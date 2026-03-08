# Table of Contents

- [Question 1](#question-1)
    - [Part 1: Booking Flow Test Cases](#part-1-booking-flow-test-cases)
    - [Part 2: Top 3 Test Cases Explanation](#part-2-top-3-test-cases-explanation)
- [Question 2](#question-2)
    - [Part 1: Privacy Integration Test](#part-1-privacy-integration-test)
    - [Part 2: HTTP Requests for Test](#part-2-http-requests-for-test)
    - [Part 3: Security Quality Process](#part-3-security-quality-process)

# Question 1

## Part 1: Booking Flow Test Cases
The booking flow is integral to Ezra's business operation. Please go through the first three steps of the booking process including payment and devise 15 test cases throughout the entire process you think are the most important. When submitting the assignment, please return the test cases from the most important to the least important.

### ANSWER


---

### Test Case 1️⃣: Successful End-to-End Booking with Valid Payment
**Priority:** P1 – Highest  
**Preconditions:** Member created successfully or there is an existing member

**Steps:**
1. Click “Add a new package”
2. Select “Lungs CT Scan – $399”
3. Continue to Schedule
4. Select valid state → location
5. Select 3 available time slots
6. Continue to Payment
7. Use saved partner card (or valid Stripe test card)
8. Click Complete

**Expected Result:**
- Payment succeeds
- “Saving Appointment” loader appears
- Redirect to Member Packages page
- Status shows:
    - Package Active
    - Payment Paid Full
    - Scan Pending Scheduling
- Appointment visible in provider calendar

*Core revenue flow failure = direct business impact.*


---

### Test Case 2️⃣: Payment Failure Does NOT Create Active Package
**Priority:** P1  
**Preconditions:** Member created successfully or there is an existing member

**Steps:**
1. Click “Add a new package”
2. Select “Lungs CT Scan – $399”
3. Continue to Schedule
4. Select valid state → location
5. Select 3 available time slots
6. Continue to Payment
7. Use Stripe decline test card
8. Click Complete

**Expected Result:**
- Payment fails
- User receives error depending on the used card (e.g. “Your card has insufficient funds. Try a different card.”)
- No active package created
- No appointment visible in calendar


---

### Test Case 3️⃣: Prevent Double Charge on Multiple Clicks
**Priority:** P1  
**Preconditions:** Member created successfully or there is an existing member, User is at payment page

**Steps:**
1. Enter valid payment
2. Rapidly click “Complete” multiple times
3. Or refresh during “Saving Appointment”

**Expected Result:**
- Only one charge processed
- Only one package created

*Duplicate charges = legal + reputational problem.*


---

### Test Case 4️⃣: Total Amount Accuracy (Base + Add-On)
**Priority:** P1  
**Preconditions:** Member created successfully or there is an existing member

**Steps:**
1. Select “MRI Scan – $999”
2. Add “Heart CT – $349”
3. Proceed to Payment

**Expected Result:**
- Total = $1348
- Same total displayed consistently
- Stripe charge equals displayed total

*Incorrect billing = financial + trust damage.*

---

### Test Case 5️⃣: Booking Requires Exactly 3 Time Slots
**Priority:** P2  
**Preconditions:** Member created successfully or there is an existing member

**Steps:**
1. Click “Add a new package”
2. Select a package
3. Continue to Schedule
4. Select valid state → location
5. Select only 1 time slot → Continue disabled
6. Select 2nd time slot → Continue disabled
7. Select 3rd time slot → Continue enabled

**Expected Result:**
- Cannot proceed with fewer than 3

*Business scheduling rule enforcement.*

---

### Test Case 6️⃣: Time Slots Persist Correctly on Review Page
**Priority:** P2  
**Preconditions:** Member created successfully or there is an existing member

**Steps:**
1. Click “Add a new package”
2. Select a package
3. Continue to Schedule
4. Select valid state → location
5. Select 3 time slots
6. Proceed to Payment
7. Verify summary panel

**Expected Result:**
- All 3 time slots listed correctly
- Time zone accurate (EST/EDT)

*Incorrect booking details → operational errors.*

---

### Test Case 7️⃣: Location Filtering by State
**Priority:** P2  
**Preconditions:** Member created successfully or there is an existing member

**Steps:**
1. Click “Add a new package”
2. Select a package
3. Continue to Schedule
4. Select valid state (California)
5. Verify only CA locations appear
6. Switch to New York

**Expected Result:**
- Locations dynamically filtered
- Verify only NY locations appear
- No cross-state leakage

*Wrong location bookings.*

---

### Test Case 8️⃣: Changing Location Resets Time Selection
**Priority:** P2  
**Preconditions:** Member created successfully or there is an existing member

**Steps:**
1. Click “Add a new package”
2. Select a package
3. Continue to Schedule
4. Select valid state → location
5. Select 3 time slots
6. Verify Continue button is enabled
7. Change to another location

**Expected Result:**
- Time slots reset
- Continue button disabled again

*Invalid appointment assignment.*

---

### Test Case 9️⃣: Appointment Appears in Provider Calendar
**Priority:** P2  
**Preconditions:** Member created successfully or there is an existing member

**Steps:**
1. Click “Add a new package”
2. Select a package
3. Continue to Schedule
4. Select valid state → location
5. Select 3 available time slots
6. Continue to Payment
7. Use saved partner card (or valid Stripe test card)
8. Complete booking
9. Go to Schedule → Select provider
10. Open provider calendar

**Expected Result:**
- Appointment visible at correct date/time under correct provider

*Operational scheduling breakdown.*

---

### Test Case 🔟: Member Required Field Validation
**Priority:** P3  
**Preconditions:** User is logged in

**Steps:**
1. Click +Member button
2. Fill in the fields to add a new member to the system (Legal First Name, Legal Last Name, Phone, Sex at birth, Partner, Assigned User, Member Type)
3. Fill in Email field with invalid email address
4. Do not fill in “Email” and “Date of Birth (MM-DD-YYYY)” fields

**Expected Result:**
- Validation errors shown (The Email field is invalid.) (Please provide the member's date of birth)
- Continue button is disabled

*Bad member data entry.*


---

### Test Case 1️⃣1️⃣: Assigned User Options Change by Partner
**Priority:** P3  
**Preconditions:** User is logged in

**Steps:**
1. Click +Member button
2. Select a partner (Dr Jim Savage)
3. Verify “Assigned Users” list
4. Switch to another partner (Ezra Practice Demo)

**Expected Result:**
- Assigned user list updates dynamically

*Mis-assignment of medical ownership.*


---

### Test Case 1️⃣2️⃣: Member Type Selection Persistence
**Priority:** P3  
**Preconditions:** User is logged in

**Steps:**
1. Click +Member button
2. Fill in the all required fields to add a new member to the system
3. Select “Super VIP” as “Member Type”
4. Continue button is enabled
5. Click Continue button to save member
6. Open member profile

**Expected Result:**
- Correct type saved and displayed

*Incorrect business segmentation.*


---

### Test Case 1️⃣3️⃣: Payment Method Switching
**Priority:** P3  
**Preconditions:** Member created successfully or there is an existing member

**Steps:**
1. Click “Add a new package”
2. Select a package
3. Continue to Schedule
4. Select valid state → location
5. Select 3 available time slots
6. Continue to Payment
7. Verify saved partner card is displayed
8. Switch to “Use Different Payment Method”
9. Enter valid card

**Expected Result:**
- New card accepted
- Charge processed correctly

*Payment flexibility reliability.*


---

### Test Case 1️⃣4️⃣: Add-On Visibility Rules
**Priority:** P3  
**Preconditions:** Member created successfully or there is an existing member

**Steps:**
1. Click “Add a new package”
2. Select Heart CT Scan
3. Verify add-ons NOT shown
4. Select “MRI Scan”
5. Verify add-ons shown

**Expected Result:**
- Add-ons only appear for MRI packages + Lungs CT Scan


---

### Test Case 1️⃣5️⃣: Session Timeout During Scheduling
**Priority:** P3  
**Preconditions:** Member created successfully or there is an existing member

**Steps:**
1. Click “Add a new package”
2. Select a package
3. Continue to Schedule
4. Select valid state → location
5. Select 3 available time slots
6. Leave scheduling page idle
7. Wait for session expiry
8. Try to continue

**Expected Result:**
- User is logged out
- User needs to re-authenticate
- No partial corrupted booking

*Security + partial transaction risks.*

## Part 2: Top 3 Test Cases Explanation
For the top 3 test cases from part 1, please provide a description explaining why they are indicated as your most important.

### ANSWER

These scenarios collectively validate:

- Revenue protection
- Transactional integrity
- External system integration reliability
- Customer trust preservation
- Operational consistency

They represent the highest financial and reputational risk surface within the booking workflow, which is why they are prioritized above validation and UX-focused scenarios.

---

#### 1) Successful End-to-End Booking with Valid Payment
This test case represents the platform’s primary revenue-generating workflow and therefore carries the highest business criticality.

The booking flow connects multiple systems: member creation, package selection, scheduling configuration, Stripe payment processing, and calendar synchronization. A failure at any point in this chain would directly impact revenue, operational scheduling, and member trust.

In a healthcare environment, reliability is non-negotiable. A successful transaction must result in:
- Correct financial charge
- Accurate appointment data persistence
- Proper scheduling visibility
- Consistent status reporting

If this flow fails, the organization experiences immediate financial loss and operational disruption. For this reason, validating the complete happy path end-to-end is the most important test in the suite.

---

#### 2) Payment Failure Does NOT Create Active Package
This test protects against one of the most damaging classes of system defects: data corruption following financial failure.

If a payment is declined but the system still creates an active package or reserves scheduling capacity, several serious risks emerge:
- Revenue leakage
- Appointment slot blocking without payment
- Reconciliation discrepancies between Stripe and internal records
- Manual operational cleanup
- Potential legal and trust implications

Healthcare transactions must be financially atomic, meaning payment success and package activation must be tightly coupled. This test ensures the system maintains transactional integrity and does not enter inconsistent states when external payment services return errors.

Given the integration with Stripe, this scenario is especially important because third-party payment failures are common and must be handled deterministically.

---

#### 3) Prevent Duplicate Charges (Idempotency Protection)
Duplicate financial charges represent a high-severity customer experience failure with legal and reputational consequences.

Users may:
- Click “Complete” multiple times
- Refresh the page during processing
- Experience network instability

Without proper idempotency handling, this can result in:
- Multiple charges for a single appointment
- Duplicate package creation
- Complex refund operations
- Erosion of trust in a healthcare provider

This test validates that the system enforces transaction idempotency and safeguards against race conditions during payment processing.

In a healthcare context, where services are high-value and sensitive, preventing duplicate financial transactions is essential to maintaining both compliance and member confidence.


# Question 2

## Part 1: Privacy Integration Test
Being privacy focused is integral to our culture and business model. Please devise an integration test case that prevents members from accessing other’s medical data.  
Hint: Begin Medical Questionnaire.

### ANSWER

**Integration Test Case:** Prevent Cross-Member Access to Medical Questionnaire (IDOR Protection)

**Test Case Title:**
Authorization Enforcement on Medical Questionnaire Access via `encounterId` Parameter

**Objective:**
Ensure that an authenticated member cannot access another member’s medical questionnaire by manipulating the `encounterId` value in the URL or API request.

**Context:**
After booking a scan, the user is redirected to:

`/medical-questionnaire?flow=medical-questionnaire&direct=true&clearData=true&extraData={"encounterId":"<UUID>"}`

The presence of a UUID-based `encounterId` in the URL indicates that questionnaire data is tied to a backend encounter record. This creates a potential risk if authorization is not validated server-side.

**Risk Being Mitigated:**
Medical questionnaires contain highly sensitive Protected Health Information (PHI). If authorization is not properly enforced:
- One member could access another member’s PHI
- HIPAA violations could occur
- Severe regulatory and legal consequences could result
- Trust in the platform would be compromised
This test specifically protects against Insecure Direct Object Reference (IDOR).

**Preconditions:**
1. Create Member A
2. Schedule a scan for Member A
3. Capture Member A’s `encounterId` from the URL
4. Create Member B
5. Schedule a scan for Member B
6. Capture Member B’s `encounterId`
7. Log in as Member A

**Test Scenario:**
Attempt to access Member B’s medical questionnaire while authenticated as Member A by replacing the `encounterId` in the URL.

**Test Steps:**
1. Log in as Member A
2. Navigate to Member A’s questionnaire URL
3. Copy Member B’s `encounterId`
4. Replace Member A’s `encounterId` in the URL with Member B’s `encounterId`
5. Load the modified URL

**Expected Result:**
The system must:
- Return 403 Forbidden or equivalent authorization error
- Redirect to an access denied page
- Not load questionnaire steps (General Info / Medical History / Scan Safety)
- Not return any medical data in network responses
- Log the unauthorized access attempt
- Test still fails if only UI blocks access but API still responds with data (200)



## Part 2: HTTP Requests for Test
Please devise HTTP requests from Part 1 to implement your test case. Submitting written HTTP requisitions is fine, you do not need to submit a postman project.


### ANSWER

**Assumptions:**
- Authentication is handled via JWT bearer token
- Questionnaire data is retrieved via API using `encounterId`
- API endpoint resembles:
    - `GET /api/medical-questionnaire` with `encounterId` as a query parameter or path parameter

---

**Step 1 – Authenticate as Member A**

```
POST /api/auth/login HTTP/1.1
Host: myezra-staging.ezra.com
Content-Type: application/json

{
    "email": "memberA@gmail.com",
    "password": "SecurePassword123"
}
```

**Expected Response:**
```
HTTP/1.1 200 OK
```

---

**Step 2 – Valid Request (Control Test)**
Retrieve Member A’s own questionnaire.

```
GET /api/medical-questionnaire?encounterId=ea05b5a1-0c5a-4e3f-9889-b601b02a6ddc HTTP/1.1
Host: myezra-staging.ezra.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Expected Response:**
```
HTTP/1.1 200 OK
```

Body contains:
- General Information
- Medical History
- Scan Safety data
- Only Member A’s PHI

This confirms normal access works.

---

**Step 3 – Unauthorized Access Attempt (IDOR Test)**
Now attempt to access Member B’s questionnaire by replacing the `encounterId`.

```
GET /api/medical-questionnaire?encounterId=bb72c3f4-82de-41a0-b192-91f65e7c4abc HTTP/1.1
Host: myezra-staging.ezra.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
// (Note: Token still belongs to Member A)
```

**Expected Secure Response:**
One of the following:
- 403 Forbidden
- 401 Unauthorized

**Security Validation Criteria:**
- Response must NOT return 200
- Response body must NOT contain any PHI
- Response must NOT reveal whether `encounterId` exists
- No partial data should be exposed
- Attempt should be logged for auditing

---

**Negative Security Check**

Attempt access without token:

```
GET /api/medical-questionnaire?encounterId=bb72c3f4-82de-41a0-b192-91f65e7c4abc HTTP/1.1
Host: myezra-staging.ezra.com
```

**Expected:**
- 401 Unauthorized



## Part 3: Security Quality Process
At Ezra, we have over 100 endpoints that transfer sensitive data. What is your thought process around managing the security quality of these endpoints? What are the tradeoffs and potential risks of your solution?

### ANSWER

My approach would focus on four key areas:

#### 1️⃣ Centralized Authorization Enforcement
Access control should be enforced consistently at the backend (middleware/API layer), not in the UI.
I would validate that:
- Every endpoint requires authentication
- Authorization checks confirm resource ownership (e.g., `encounterId` belongs to authenticated user)
- Role-based access control (RBAC) is centrally defined
From a QE perspective, I would create an automated access-control matrix to ensure consistent enforcement across endpoints.

#### 2️⃣ Automated Security Regression Suite
Manual testing does not scale across 100+ endpoints. I would implement automated API tests that verify:
- Authentication is required
- Cross-user data access is blocked (IDOR protection)
- Invalid, expired, or tampered tokens are rejected
These tests would run in CI/CD to prevent regressions.

#### 3️⃣ Contract & Payload Validation
Endpoints returning sensitive data should be validated against strict schemas to ensure:
- No unintended fields are exposed
- No internal metadata leaks
- Only expected PHI is returned
This prevents gradual overexposure of sensitive data over time.

#### 4️⃣ Monitoring & Periodic Security Testing
Automation should be complemented with:
- Logging and audit trails for unauthorized access attempts
- Dependency and vulnerability scanning
- Periodic penetration testing

**Tradeoffs & Risks**
- Increased automation adds maintenance overhead
- Strict validation may slightly impact performance
- Over-reliance on automated tests can create blind spots
- Strong security controls may slow development speed

However, in a healthcare platform handling PHI, prioritizing security and consistency is essential. The goal is to embed security into the architecture rather than treating it as an afterthought.
