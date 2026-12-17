
# Core Design Document

## 1. User Stories

1. As a user, I want to register an account so that I can access the platform.
2. As a user, I want to create a community so that people can connect.
3. As a user, I want to view all available communities.
4. As a user, I want to search for communities by name.
5. As a user, I want to view details of a community.
6. As a community owner, I want to manage my community.
7. As a member, I want to join and participate in communities.
8. As an administrator, I want to manage users and communities.

## 2. Roles

### Platform-Level Roles

- Admin: Manages the entire platform.
- User: Can create, join and participate in communities.

### Community-Level Roles

- Owner: Creates and manages a community.
- Moderator: Helps manage members and community activities.
- Member: Participates in community activities.

## 3. Entities

### User
- id
- name
- email
- password
- role
- createdAt

### Community
- id
- name
- description
- type
- createdAt

### Membership
- id
- userId
- communityId
- role
- joinedAt

### Post
- id
- userId
- communityId
- content
- createdAt

### Event
- id
- communityId
- title
- description
- eventDate
- createdAt

## 4. API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Get all communities |
| GET | /api/communities?search=tech | Search communities by name |
| GET | /api/communities/:id | Get community by ID |
| POST | /api/communities | Create a community |
