---
title: Mariveno
summary: A public event-planning website connected to a private workspace for guests, RSVPs, seating, budgets, and documents.
eyebrow: Event planning
stage: Live website and portal
weight: 1
category: web
visual: application
case_study: true
role: Website and application development
decision: Separate public event information, guest invitation access, and private organizer workspaces.
evidence: Live website and portal, with isolated journey tests and recorded production layout checks.
cover: /media/projects/mariveno.webp
cover_alt: Mariveno’s live event-planning homepage with a photographed garden reception
cover_caption: Live website · Mariveno
tags:
  - Django
  - PostgreSQL
  - JavaScript
  - Stripe
links:
  - type: site
    label: Visit Mariveno
    url: https://mariveno.com/
  - type: site
    label: Explore the portal
    url: https://mariveno.com/event-portal/
---

## The problem

Event planning combines information with different audiences. Guests need an invitation and a way to respond; organizers need budgets, documents, seating plans, and private notes. Mariveno connects service discovery to that planning work without treating every event detail as public.

## My role

I developed the public website and Django client portal, including account and subscription workflows. Organizers can create an event, manage guests and RSVPs, arrange seating, track tasks and budgets, and work with vendors and documents.

## The decision

**Public event pages, private invitation links, and organizer accounts have separate access paths.** A guest-specific link allows an RSVP update without granting access to the planning workspace. Organizer views resolve events through the signed-in owner; document access also checks staff permissions and whether a file is shared with the client.

That separation adds permission checks across pages, downloads, and summaries. It lets an organizer publish selected event information while retaining control of planning material. Invitations also remain an explicit action after a guest import, rather than an automatic consequence of uploading a list.

## What works

The live site leads visitors from services to account creation and the portal. Inside the planning flow, guest responses feed organizer counts and progress views alongside tasks, seating, and documents.

Isolated journey tests exercised event creation, guest changes, private-link RSVPs, document access, and seating updates. Cross-account requests were rejected, and invalid seating saves preserved the previous plan. Separate production browser checks covered portal layouts without changing customer records.

## Current boundary

The website and portal are live. The demonstrated results cover application behavior and access boundaries; they do not establish customer adoption, conversion gains, or successful real payment settlement. Authenticated planning views require an account.
