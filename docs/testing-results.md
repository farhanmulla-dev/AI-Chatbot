# CampusConnect – End-to-End Browser & Unit Testing Results

- **Unit Tests (`npm test` / Vitest):** 9/9 passed (`tests/intentEngine.test.ts`)
- **Production Build (`npm run build`):** Passed (`tsc -b && vite build`)
- **End-to-End Browser Tests (Google Chrome via Playwright against `vite preview`):** 17/17 passed
- **Console Errors:** 0
- **Uncaught Page Errors:** 0

| Test ID | Description | User Input | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-01 | Initial Welcome Screen & Quick Replies | Open application URL | Displays CampusConnect welcome greeting and 10 suggested topic buttons | Welcome message rendered with 10 quick-reply topic buttons | **PASS** |
| TC-02 | Admission Information (Free-Text + Enter Key) | How can I apply for admission? | Explains 6-step admission process and asks an eligibility follow-up | Matched "Admission Information"; displayed 6-step process and follow-up question | **PASS** |
| TC-03 | Alternative Admission Phrasings & Send Button | 4 varied admission queries via Send button | All 4 phrasings resolve to Admission Information intent | All 4 phrasings matched Admission Information | **PASS** |
| TC-04 | Courses & Programs (Quick-Reply Click) | Click "Courses" quick-reply button | Displays illustrative UG and PG program categories clearly labeled as sample info | Matched "Courses & Programs"; shows UG & PG categories with illustrative label | **PASS** |
| TC-05 | Fee Information & Payment Guidance | What is the college fee? | Resolves to "Fee & Payment Guidance" with accurate guidance | Matched "Fee & Payment Guidance"; response includes "Accounts Department" | **PASS** |
| TC-06 | Library Facilities & Sample Timings | What are the library timings? | Resolves to "Library Facilities & Timings" with accurate guidance | Matched "Library Facilities & Timings"; response includes "Sample Library Timings (Illustrative)" | **PASS** |
| TC-07 | Examination Information & Notices | When are the examinations? | Resolves to "Examination Information" with accurate guidance | Matched "Examination Information"; response includes "Examination Department" | **PASS** |
| TC-08 | Scholarships & Financial Assistance | Are scholarships available? | Resolves to "Scholarships & Financial Aid" with accurate guidance | Matched "Scholarships & Financial Aid"; response includes "Merit-Based Assistance" | **PASS** |
| TC-09 | Hostel Facilities Inquiry | Does the college provide hostel facilities? | Resolves to "Hostel Facilities" with accurate guidance | Matched "Hostel Facilities"; response includes "Hostel Office" | **PASS** |
| TC-10 | Transportation Facilities Inquiry | Is college transportation available? | Resolves to "Transportation Facilities" with accurate guidance | Matched "Transportation Facilities"; response includes "Transport Department" | **PASS** |
| TC-11 | Campus Facilities Overview | What facilities are available on campus? | Resolves to "Campus Facilities" with accurate guidance | Matched "Campus Facilities"; response includes "Computer Laboratories" | **PASS** |
| TC-12 | Contact Support Directory | How can I contact the college? | Resolves to "Contact & Student Support" with accurate guidance | Matched "Contact & Student Support"; response includes "Sample Demo Email" | **PASS** |
| TC-13 | Unsupported Query Fallback Handling | Can you book me a flight? | Displays polite fallback message and shows all 10 available topics | Matched "Fallback Response"; rendered fallback notice and 10 topic buttons | **PASS** |
| TC-14 | Multi-Turn Conversation, Keyword Disambiguation & Persistence | Admissions -> Eligibility follow-up -> "What is the hostel fee?" -> Page Reload | Disambiguates "hostel fee" to Hostel Facilities and preserves history after reload | Resolved "hostel fee" to "Hostel Facilities"; 7/7 messages persisted after reload | **PASS** |
| TC-15 | Conversation Reset Functionality | Click "Reset Chat" button | Clears history and restores the single initial welcome message | Conversation reset cleanly; 1 welcome message displayed | **PASS** |
| TC-16 | Mobile Responsive Layout & Topic Drawer (390x844) | Resize viewport to 390x844, send query, toggle mobile sidebar | No horizontal overflow; responsive layout and slide-over topic drawer work cleanly | Horizontal overflow: false; mobile drawer opened and closed smoothly | **PASS** |
| TC-17 | Browser Console & Runtime Error Check | Inspect browser console & uncaught page errors across all interactions | Zero console errors and zero uncaught exceptions | Console errors: 0, Page errors: 0 | **PASS** |
