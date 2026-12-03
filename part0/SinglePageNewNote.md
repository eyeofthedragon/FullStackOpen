```mermaid

sequenceDiagram
    participant browser
    participant server

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    activate server
    server-->>browser: Status code 201: Created
    deactivate server

    Note left of server: POST request includes the data in JSON format. JavaScript event handler on the browser side creates the new note and adds it to the page, then sends the note to the server.



```