class Api::AdvisoryBoardMembersController < ApplicationController
  def index
    members = AdvisoryBoardMember.all.order(:name)
    render json: members.map { |member| member_json(member) }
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
end

