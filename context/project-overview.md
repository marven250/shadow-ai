# Shadow AI

## Overview

Shadow AI is a real-time collaborative system design workspace. Users describe a system in plain English, an AI agent maps that system onto a shared canvas, collaborators refine the architecture, and the app generates a technical specification from the resulting graph. 

## Goals

1. Let authenticated users create and manage architecture projects.
2. Provide a collaborative, real-time canvas for system design.
3. Let users import prebuilt starter system designs into the canvas.
4. Let AI generate an initial architecture from a natural language prompt.
5. Let collaborators refine the generated architecture.
6. Convert the final graph into a persistent markdown technical spec.

## Core User Flow

1. User signs in
2. User creates or selects a project
3. User enters the project workspace
4. User optionally imports a starter system design template into the canvas
5. User prompts the AI to generate or extend the system design
6. AI generates nodes and edges in the shared canvas
7. Collaborators edit and refine the design
8. User triggers spec generation
9. App persists the generated Markdown spec
10. User reviews or downloads the spec

## Features

### Authentication and Projects

- User sign-in and route protection
- Project creation, ownership, and collaborator access 
- Project List and Workspace Navigation 

### Collaborative Canvas

- Shared real-time canvas using Live Blocks and React Flow. 
- Live cursors, presence indicators, and node/edge editing 
- Canvas snapshots persisted to the file system. 

### Starter System Designs
- A curated library of pre-built system design templates 
- Users can import a starter template into the canvas at any point during editing.
- Templates are static canvas snapshots loaded directly into the active room. 
- Covers common patterns: monolith, microservices, event-driven, serverless, and more. 

### AI Architecture Generation
- AI generates a system design from a user-supplied prompt.
- Output is structured as canvas nodes and edges written into the shared room. 
- Generation runs as a durable background task. 

### Spec Generation
- The current Canvas graph is converted into a Markdown technical specification. 
- Specs are persisted as files and linked to the project in the database. 
- Users can view and download generated specs. 


## Scope

### In Scope
- Authentication and Route Protection 
- Project creation and ownership 
- Collaborator access by project. 
- Starter System Design Template Library and Import 
- Real-time shared canvas with nodes, edges, and presence 
- AI-powered architecture generation from prompts. 
- AI-powered Markdown spec generation from the Canvas graph. 
- Persistent storage for project metadata and generated artifacts 
- Spec Download

### Out of Scope
- Building and subscription systems. 
- Enterprise permission tiers beyond owner and collaborator 
- Version spec history and review workflows 
- Production object storage migration 
- Mobile-native Applications

## Success Criteria

1. A signed-in user can create and open a project.
2. Multiple users can collaborate in the same canvas simultaneously.
3. A user can import a pre-built starter design into the canvas.
4. AI can generate an architecture into the shared room from a prompt.
5. The graph can be converted into a persistent Markdown spec.
6. Project metadata and generated artifacts are stored in the correct layers.

