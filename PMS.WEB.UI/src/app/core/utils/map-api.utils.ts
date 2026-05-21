// Mission / Medical Mission mapping
export function mapMission(apiMission: any): any {
  return {
    id: apiMission.id,
    title: apiMission.title,
    description: apiMission.description,
    fullDesc: apiMission.full_description,
    type: apiMission.type,
    typeClass: getMissionTypeClass(apiMission.type),
    status: apiMission.status,
    statusClass: getMissionStatusClass(apiMission.status),
    date: apiMission.mission_date,
    location: apiMission.location,
    organizer: apiMission.organizer,
    volunteers: apiMission.volunteers_target,
    patientsServed: apiMission.patients_served,
    isEnrolled: apiMission.is_enrolled ?? false,
    services: apiMission.services ? JSON.parse(apiMission.services) : [],
    createdAt: apiMission.created_at,
    updatedAt: apiMission.updated_at
  };
}

function getMissionTypeClass(type: string): string {
  const map: Record<string, string> = {
    medical_mission: 'bg-primary',
    community_service: 'bg-success',
    awareness_drive: 'bg-info'
  };
  return map[type] || 'bg-secondary';
}

function getMissionStatusClass(status: string): string {
  const map: Record<string, string> = {
    upcoming: 'badge-warning',
    ongoing: 'badge-info',
    completed: 'badge-success',
    cancelled: 'badge-danger'
  };
  return map[status] || 'badge-secondary';
}

// Election mapping
export function mapElection(apiElection: any): any {
  return {
    id: apiElection.id,
    title: apiElection.title,
    description: apiElection.description,
    startDate: apiElection.start_date,
    endDate: apiElection.end_date,
    status: apiElection.status,
    votersCount: apiElection.voters_count || 0,
    turnout: apiElection.turnout || 0,
    votescast: apiElection.votes_cast || 0,
    positions: (apiElection.positions || []).map(mapPosition)
  };
}

function mapPosition(apiPos: any): any {
  return {
    id: apiPos.id,
    name: apiPos.name,
    maxVotes: apiPos.max_votes,
    sortOrder: apiPos.sort_order,
    candidates: (apiPos.candidates || []).map(mapCandidate)
  };
}

function mapCandidate(apiCand: any): any {
  return {
    id: apiCand.id,
    name: apiCand.name,
    specialty: apiCand.specialty,
    track: apiCand.track,
    bio: apiCand.bio,
    photoUrl: apiCand.photo_url,
    initials: getInitials(apiCand.name),
    isSelected: false,      // UI state (not from API)
    votePercent: 0          // computed later
  };
}

function getInitials(fullName: string): string {
  return fullName.split(' ').map(n => n[0]).join('').toUpperCase();
}