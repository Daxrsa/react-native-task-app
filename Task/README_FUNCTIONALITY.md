# Task App - Implemented Functionality

This document describes what is currently implemented in the application.

## Overview

The app is a task manager built with Expo Router and React Native. It includes:

- A Tasks tab for managing personal tasks.
- An Ideas tab for pulling suggestion data from a remote API.
- Task detail and task creation flows.
- Local persistence with AsyncStorage.

## Implemented Features

### 1) Task List (Tasks tab)

- Shows all tasks in descending creation order (newest first).
- Displays task counters in the header:
  - pending count
  - completed count
- Supports text search by task title.
- Supports status filtering:
  - all
  - pending
  - completed
- Supports quick status toggle directly from each row.
- Includes empty states:
  - no tasks yet
  - no results for current search/filter

### 2) Create Task

- Floating action button opens a modal "New Task" screen.
- Form fields:
  - title (required)
  - description (optional)
- Validation rules:
  - title required
  - title min length: 2
  - title max length: 100
  - description max length: 500
- Shows live character counters and validation messages.
- On success, creates a new task and returns to the previous screen.

### 3) Task Details

- Opens when selecting a task from the list.
- Shows:
  - status pill
  - title
  - creation timestamp
  - description (or fallback text if empty)
- Actions:
  - mark completed / mark not completed
  - delete task (with confirmation)
- Handles missing/deleted task IDs with a dedicated "Task not found" state.

### 4) Ideas Tab (Remote Suggestions)

- Fetches todo suggestions from DummyJSON API.
- Supports pull-to-refresh.
- Handles loading and API error states.
- Allows adding a suggestion as a task.
- Marks already-added suggestions in the current session.
- Includes quick navigation back to Tasks after adding suggestions.

### 5) Data Persistence

- Tasks are stored locally using AsyncStorage.
- Data is hydrated on app start.
- Corrupt storage is safely ignored and the app starts with an empty list.

### 6) Navigation and App Structure

- File-based routing with Expo Router.
- Native bottom tabs:
  - Tasks
  - Ideas
- Stack routes:
  - task/new (modal)
  - task/[id] (detail)

### 7) Theming and UI Foundation

- Light/dark theme support through the Expo Router ThemeProvider.
- Custom themed UI components used across screens.
- Animated splash overlay is rendered at app startup.

## Current Functional Notes

- The task update function exists in state management but no dedicated edit screen is currently exposed in the UI.
- Ideas are fetched from a public API and require network connectivity.
- Some Android emulator behavior can vary by AVD/device settings (keyboard input and touch responsiveness are environment-dependent).

## Tech Summary

- Framework: Expo + React Native
- Routing: Expo Router
- State: React Context + hooks
- Persistence: AsyncStorage
- External data source: DummyJSON todos API
