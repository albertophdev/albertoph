---
title: Orbit Agents
summary: I’m developing Orbit, a native desktop app written in Rust for creating and coordinating AI agents, connecting tools and working through multi-step tasks in a chat.
publishedAt: '2026-12-24'
slug: orbit-agents
link: '/en/'
action: Back to the homepage
---

I started Orbit Agents to solve a problem I run into every day. I want to work with different AI agents without losing context as I switch tasks. Orbit is a native desktop app written in Rust, with a chat interface and dedicated screens for configuring agents, tools, workflows and automations.

I already use Orbit to develop the app itself. The interface is separate from the application core, which contains the domain model, business rules, use cases and connections to providers and tools.

## Configurable agents

Each agent can have its own instructions, model, connection and permissions. I can set up specialised profiles for tasks such as analysing requirements, implementing a feature or reviewing changes.

I can also configure agents and workflows by describing what I want in the main chat. Orbit holds any proposed changes to the catalogue for review before applying them.

## Models and connections

Orbit can connect to ChatGPT accounts, models available through OpenRouter and local Ollama services. Each agent keeps its own connection and model settings. The main chat has a separate selector.

For long conversations, I can set a token budget. Orbit summarises older messages when needed and keeps a record of file operations in the conversation’s memory.

## Tools and file access

Agents can be granted permission to read and write files, ask questions and use other tools. Orbit supports browsing folders, searching by file name or content, reading and writing files, and applying patches.

I can set permissions for each chat, agent or workflow, grant read or write access to specific folders and add exclusions. Orbit checks paths before each operation, logs activity and shows the results in the chat and in the run history.

MCP servers give agents access to external tools. I can configure, test and approve servers in Orbit and choose which ones each agent can use.

## Workflows and multi-step tasks

A workflow can chain several agents together. For example, one extracts the requirements, another implements the feature and a third reviews the result. Each step receives the original message and can build on the previous step’s output.

For longer tasks, Orbit can keep a plan visible with the status and dependencies of each step. The steps stay in the history, so I can resume unfinished work from the chat.

Each run has a dedicated view where I can inspect individual steps and see tool operations in order. I can ask Orbit to stop after the current step, letting the agent finish the response it has already started.

## Web search and automation

Orbit can search the web and read pages as well as work with local files and MCP servers. The tools available to an agent depend on its provider and permissions.

I can also save messages and schedules for automations. For now, I launch them manually. Scheduled runs are still on the roadmap.

## Building Orbit one step at a time

Orbit Agents is an ongoing personal project. I want a flexible environment where I can combine models, agents and tools for software development and other repeatable tasks.

I built the desktop interface in Rust with Iced. Keeping the core separate means I can reuse it later from a terminal or a server.
