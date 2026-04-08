# EAMS API Documentation

Base URL: `http://localhost:5000/api`

## Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/register` | Register a new user | No |
| POST | `/login` | Login and get tokens | No |
| POST | `/refresh-token` | Get new access token | No |
| POST | `/logout` | Logout user | Yes |
| GET | `/me` | Get current user profile | Yes |

## Users (`/api/users`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | List all users (paginated) | Yes (Admin) |
| GET | `/:id` | Get user details | Yes |
| PUT | `/profile` | Update profile | Yes |
| PUT | `/change-password` | Change password | Yes |
| DELETE | `/:id` | Delete user | Yes (Admin) |

## Achievements (`/api/achievements`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | List all achievements | Yes |
| GET | `/:id` | Get achievement details | Yes |
| POST | `/` | Create an achievement | Yes |
| PUT | `/:id` | Update an achievement | Yes (Admin) |
| DELETE | `/:id` | Delete an achievement | Yes (Admin) |

## Categories (`/api/categories`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | List categories | Yes |
| GET | `/:id` | Get category | Yes |
| POST | `/` | Create category | Yes (Admin) |
| PUT | `/:id` | Update category | Yes (Admin) |
| DELETE | `/:id` | Delete category | Yes (Admin) |

## Participations (`/api/participations`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | List participations | Yes |
| POST | `/` | Create participation | Yes |
| PUT | `/:id` | Update participation | Yes |
| DELETE | `/:id` | Delete participation | Yes (Admin) |

## Certificates (`/api/certificates`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/:achievementId/upload` | Upload cert for achievement (FormData) | Yes |
| GET | `/achievement/:achievementId` | Get certs for achievement | Yes |
| GET | `/download/:id` | Download a certificate | Yes |
| DELETE | `/:id` | Delete a certificate | Yes (Admin) |

## Admin Analytics (`/api/admin`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/dashboard` | Admin dashboard stats | Yes (Admin) |
| GET | `/activity-logs` | Admin activity logs | Yes (Admin) |
| GET | `/notifications` | Get user notifications | Yes |
| PUT | `/notifications/:id/read`| Mark as read | Yes |
| PUT | `/notifications/read-all`| Mark all as read | Yes |

## Reports (`/api/reports`)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/student/:studentId` | Get student full report | Yes |
| GET | `/categories` | Get category full report | Yes (Admin) |
| GET | `/export/csv` | Export achievements CSV | Yes (Admin) |
| GET | `/export/pdf` | Export achievements PDF | Yes (Admin) |
| GET | `/student-dashboard` | Get student dashboard stats | Yes |
