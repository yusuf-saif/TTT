# Google Sheet Schema

## Sheets
### 1) Books
| Column | Type | Example |
|---|---|---|
| BookID | string | B2026-03 |
| Title | string | The Alchemist |
| Author | string | Paulo Coelho |
| Month | string | March |
| Year | number | 2026 |
| MeetingDate | date (YYYY-MM-DD) | 2026-03-28 |

### 2) Reviews
| Column | Type | Notes |
|---|---|---|
| Timestamp | datetime | Auto |
| BookID | string | Required |
| Name | string | Required |
| Rating | number 1–5 | Required |
| Review | string | Required |

### 3) Members
| Column | Type | Notes |
|---|---|---|
| Timestamp | datetime | Auto |
| Name | string | Required |
| Email | string | Required |
| Reason | string | Required |
| Approved | YES/NO | Optional manual |
