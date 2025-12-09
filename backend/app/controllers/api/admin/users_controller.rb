class Api::Admin::UsersController < ApplicationController
  include Authenticable

  # GET /api/admin/users
  def index
    users = User.where(role: 'admin').order(created_at: :desc)
    render json: users.map { |user|
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        created_at: user.created_at,
        updated_at: user.updated_at
      }
    }
  end

  # GET /api/admin/users/:id
  def show
    user = User.find(params[:id])
    render json: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      created_at: user.created_at,
      updated_at: user.updated_at
    }
  end

  # POST /api/admin/users
  def create
    user = User.new(user_create_params)
    user.role = 'admin'

    if user.save
      # Log the creation
      AuditLog.create(
        user: current_user,
        action: 'user_created',
        details: { new_user_email: user.email },
        ip_address: request.remote_ip,
        user_agent: request.user_agent
      )

      render json: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }, status: :created
    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # PUT /api/admin/users/:id
  def update
    user = User.find(params[:id])

    # Prevent editing the root user by other admins
    if user.id == 1 && current_user.id != 1
      render json: { error: 'Only the root admin can edit their own account' }, status: :forbidden
      return
    end

    # Prevent removing the last admin
    if params[:user][:role] && params[:user][:role] != 'admin'
      admin_count = User.where(role: 'admin').count
      if admin_count <= 1
        render json: { error: 'Cannot remove the last admin user' }, status: :unprocessable_entity
        return
      end
    end

    if user.update(user_update_params)
      # Log the update
      AuditLog.create(
        user: current_user,
        action: 'user_updated',
        details: { updated_user_email: user.email },
        ip_address: request.remote_ip,
        user_agent: request.user_agent
      )

      render json: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  # DELETE /api/admin/users/:id
  def destroy
    user = User.find(params[:id])

    # Prevent deleting the root user (first admin user with ID = 1)
    if user.id == 1
      render json: { error: 'Cannot delete the root admin user' }, status: :forbidden
      return
    end

    # Prevent deleting yourself
    if user.id == current_user.id
      render json: { error: 'Cannot delete your own account' }, status: :forbidden
      return
    end

    # Prevent deleting the last admin
    admin_count = User.where(role: 'admin').count
    if admin_count <= 1
      render json: { error: 'Cannot delete the last admin user' }, status: :unprocessable_entity
      return
    end

    # Log the deletion
    AuditLog.create(
      user: current_user,
      action: 'user_deleted',
      details: { deleted_user_email: user.email },
      ip_address: request.remote_ip,
      user_agent: request.user_agent
    )

    user.destroy!
    head :no_content
  end

  # POST /api/admin/users/:id/reset_password
  def reset_password
    user = User.find(params[:id])

    # Prevent resetting password for the root user by other admins
    if user.id == 1 && current_user.id != 1
      render json: { error: 'Cannot reset password for the root admin user' }, status: :forbidden
      return
    end

    # Generate temporary password
    temp_password = SecureRandom.urlsafe_base64(12)

    if user.update(password: temp_password, password_confirmation: temp_password)
      # Log the password reset
      AuditLog.create(
        user: current_user,
        action: 'admin_password_reset',
        details: { reset_user_email: user.email },
        ip_address: request.remote_ip,
        user_agent: request.user_agent
      )

      render json: {
        message: 'Password reset successfully',
        temporary_password: temp_password,
        email: user.email
      }
    else
      render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def user_create_params
    params.require(:user).permit(:email, :name, :password, :password_confirmation)
  end

  def user_update_params
    params.require(:user).permit(:email, :name, :password, :password_confirmation)
  end
end
