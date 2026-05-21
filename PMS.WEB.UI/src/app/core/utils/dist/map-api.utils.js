"use strict";
exports.__esModule = true;
exports.mapElection = exports.mapMission = void 0;
// Mission / Medical Mission mapping
function mapMission(apiMission) {
    var _a;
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
        isEnrolled: (_a = apiMission.is_enrolled) !== null && _a !== void 0 ? _a : false,
        services: apiMission.services ? JSON.parse(apiMission.services) : [],
        createdAt: apiMission.created_at,
        updatedAt: apiMission.updated_at
    };
}
exports.mapMission = mapMission;
function getMissionTypeClass(type) {
    var map = {
        medical_mission: 'bg-primary',
        community_service: 'bg-success',
        awareness_drive: 'bg-info'
    };
    return map[type] || 'bg-secondary';
}
function getMissionStatusClass(status) {
    var map = {
        upcoming: 'badge-warning',
        ongoing: 'badge-info',
        completed: 'badge-success',
        cancelled: 'badge-danger'
    };
    return map[status] || 'badge-secondary';
}
// Election mapping
function mapElection(apiElection) {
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
exports.mapElection = mapElection;
function mapPosition(apiPos) {
    return {
        id: apiPos.id,
        name: apiPos.name,
        maxVotes: apiPos.max_votes,
        sortOrder: apiPos.sort_order,
        candidates: (apiPos.candidates || []).map(mapCandidate)
    };
}
function mapCandidate(apiCand) {
    return {
        id: apiCand.id,
        name: apiCand.name,
        specialty: apiCand.specialty,
        track: apiCand.track,
        bio: apiCand.bio,
        photoUrl: apiCand.photo_url,
        initials: getInitials(apiCand.name),
        isSelected: false,
        votePercent: 0 // computed later
    };
}
function getInitials(fullName) {
    return fullName.split(' ').map(function (n) { return n[0]; }).join('').toUpperCase();
}
