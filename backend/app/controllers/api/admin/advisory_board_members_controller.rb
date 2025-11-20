class Api::Admin::AdvisoryBoardMembersController < ApplicationController
  include Authenticable
  include Rails.application.routes.url_helpers

  def index
    members = AdvisoryBoardMember.all.order(:name)
    render json: members.map { |member| member_json(member) }
  end

  def show
    member = AdvisoryBoardMember.find(params[:id])
    render json: member_json(member)
  end

  def create
    member = AdvisoryBoardMember.new(member_params)

    if member.save
      render json: member_json(member), status: :created
    else
      render json: { errors: member.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    member = AdvisoryBoardMember.find(params[:id])

    if member.update(member_params)
      render json: member_json(member)
    else
      render json: { errors: member.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    member = AdvisoryBoardMember.find(params[:id])
    member.destroy
    head :no_content
  end

  private

  def member_json(member)
    {
      id: member.id,
      name: member.name,
      title: member.title,
      company: member.company,
      image: member.image,
      bio: member.bio
    }
  end

  def member_params
    params.require(:advisory_board_member).permit(:name, :title, :company, :image, :bio)
  end
end

