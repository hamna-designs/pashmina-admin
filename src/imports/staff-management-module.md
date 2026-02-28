➕ ADD TO SIDEBAR NAVIGATION

Add new item in sidebar:

Staff Management

Position: Below Users, above Payments (or before Settings).
This is admin-only.
Staff members themselves do NOT access or manage anything.

👩‍⚕️ STAFF MANAGEMENT MODULE (Admin Controlled Only)

Purpose:
Admin manages staff accounts, assigns them to services and appointments.
Staff members do not log in or perform actions in this version.
This is purely administrative control.

1️⃣ STAFF LIST PAGE

Route suggestion:
/admin/staff

Layout

Simple table layout.

Top Actions

“Add Staff Member” button

Search input (by name/email/phone)

Filter dropdown:

Active

Inactive

On Leave

Staff Table Columns

Staff ID

Full Name

Role / Title

Email

Phone

Assigned Services (count)

Upcoming Appointments (count)

Status (Active / Inactive / On Leave)

Actions:

View

Edit

Deactivate

Delete (with confirmation modal)

2️⃣ ADD / EDIT STAFF PAGE

Route:
/admin/staff/create
/admin/staff/:id/edit

Basic Information Section

Fields:

Full Name (required)

Role / Title (Aesthetician, Hair Specialist, Consultant, etc.)

Email

Phone

Short Bio (textarea)

Profile Photo Upload

Employment Status:

Active

Inactive

On Leave

Service Assignment Section

Multi-select dropdown:

Assign Services (from Services module list)

Show:

List of currently assigned services

Remove option per service

Working Availability Section (Basic Structure Only)

Working Days (checkboxes Mon–Sun)

Start Time

End Time

Break Time (optional)

Notes (internal only)

This availability will later connect to appointment scheduling.

Buttons

Save

Save & Activate

Cancel

3️⃣ STAFF DETAIL PAGE

Route:
/admin/staff/:id

Structured detail view with sections:

A) Profile Info

Name

Role

Email

Phone

Status

Bio

Profile photo

B) Assigned Services

List:

Service name

Duration

Remove assignment button

C) Upcoming Appointments

Table:

Appointment ID

User

Service

Date

Time

Status

Action (View Appointment)

D) Appointment History

Table:

Date

Service

User

Status (Completed / Cancelled / No-show)

E) Internal Notes (Staff-specific)

Admin-only notes:

Performance notes

Warnings

Internal comments

Add note button (textarea + save)

These notes are NOT visible to staff or users.

4️⃣ ASSIGN STAFF DURING APPOINTMENT FLOW

Update Appointment Create / Edit screen:

Add field:

Assigned Staff (dropdown)

Filtered by:

Staff status = Active

Staff assigned to that service

Staff available on selected date/time

If no staff available:

Show warning text

5️⃣ STAFF STATUS LOGIC

If staff status = Inactive:

Cannot assign to new appointments

Existing appointments remain but show warning

If staff status = On Leave:

Cannot assign within leave period

6️⃣ OPTIONAL: STAFF ROLES (STRUCTURE ONLY)

Add optional Role Types:

Senior Aesthetician

Junior Aesthetician

Hair Specialist

Consultant

Admin Assistant

This is informational only for now.

7️⃣ SAFETY CONTROLS (Under Settings Integration)

Under Settings → Staff Controls:

Add toggles:

Allow staff name visible to users

Allow users to choose staff during booking

Require staff assignment before confirming appointment

SUMMARY OF STAFF MODULE PURPOSE

✔ Admin creates staff
✔ Admin assigns services to staff
✔ Admin assigns staff to appointments
✔ Admin manages availability
✔ Admin tracks appointment history
✔ Admin adds internal notes
❌ Staff members do not log in
❌ Staff cannot manage anything