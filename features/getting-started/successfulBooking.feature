@ezra01 @smoke
Feature: Successful End-to-End Booking with Valid Payment

    As a member, I want to successfully complete an end-to-end booking process 
    using valid payment information, so that I can access the services 
    offered by Ezra without any issues.

    Background: 
        Given user is on the login page

    Scenario: Successful booking with valid payment information
        When user enters valid email and password
        When user clicks the submit button
        Then user should be logged in successfully


    


