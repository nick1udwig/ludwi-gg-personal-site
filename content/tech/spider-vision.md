# 2025-08-15T21:41:44Z

## Spider as an MCP Client and Server

Spider is the central orchestrator for the web of LLM-powered applications on Hyperware.

## MCP client

Spider is an MCP client.
It supports connecting to MCP servers, sending messages to LLMs, and doing tool loops in order to provide a full agentic MCP client.

## Repository of requests and responses

Spider is a storehouse for requests and responses from past conversations.
Requests to Spider are decorated with metadata that allows requests and responses to be stored in a way that is easy to retrieve in the future.
Some examples of metadata are:
- the type of client, for example a coding client, as opposed to a personal assistant client,
- whether or not this is expected to be useful for maintaining long-term state in a perpetual memory or a conversational memory or no long-term state,
- date, time, etc.

One trivial use of this storehouse is for a vector database for personal assistants so that your personal assistant can learn your preferences and act on them in the future.
This data might also be used to fine-tune models as open-source models become more capable.
It could be used to generate a model that speaks like you.

There are short-term obvious uses of this data, but the true expected value of this data is the long-term unexpected uses.
Data has become a very clear and obvious asset, but it has historically been owned by large corporations rather than the people producing it, or the people most interested in it.
For the first time, your data will be collected and stored for your use in the future, and not for the use of a third party.

## MCP server

Spider is an MCP server.
Spider exposes the processes of the Hyperware operating system for use by LLMs.
Hyperware processes already define their interfaces using a WIT format, and Spider exposes these in a way that is understandable to LLMs using MCP.
This greatly increases the power of your personal assistant, for example, in that if there is a chat application on Hyperware, you can easily tell your assistant to go and message other users.
If there's a calendar application, you can easily look up data in the calendar, create new calendar events, invite others to calendar events, and so on.
By providing each Hyperware API in a natural form for LLMs to consume, Spider allows your LLM to unlock the power of hyperware for its purposes.

## Three case studies

The spider was designed with a few case studies in mind.

### Hypergrid

Hypergrid is the simplest case study to consider.
Hypergrid requires an LLM chat interface and Spider allows the creation of arbitrary interfaces to it, meaning that a very thin, very simple, MCP-enabled interface can be created for Hypergrid.
Spider is a natural storehouse for conversations and so the creation of an AI enabled application is as easy as hooking it up to Spider.

### Coding agent

Anyone who has used Claude Code or another coding agent knows the power unlocked by an LLM with the ability to use tools.
The edges that Spider has over one of these existing coding agents are:
- your history of code will be automatically stored in the Spider storehouse,
- and you can access the same Spider environment from any device, mobile, desktop, tablet meaning that you can code on the go.

As LLMs improve, coding will become more and more a job of thinking and dictating project requirements.
There's no reason that this has to be bound to a desk.

Further, LLMs will increasingly be able to one-shot simple applications, which means that in combination with Hyperware's ease of deployment, users will be able to:
- speak an app requirement into their mobile device,
- have the app be created by Spider and iterated upon until it works,
- have the app deployed in their Hyperware node,
- be able to immediately access it and use it without having to touch a keyboard.

### Personal assistant

This is all well and good and the coding agent is a very cool feature in itself.
But even better is that Spider with its access to the Hyperware APIs on your node will be able to before writing code search and find if an existing application satisfies the requirements for your request.
In that case, a call can be formulated for the application and no code has to be written.
But, in the case that code is written, that application is now deployed on your node, which means that future requests will search and find that application.
So, rather than rewriting the same trivial application over and over again, your Spider will become increasingly powerful as it serves your requests and creates a suite of tools for itself to use.
Your Spider will spin its web, encompassing broader and broader functionality and all you have to do is ask it to do a task.

By nature of running on the Hyperware operating system, Spider has access to peer-to-peer cryptocurrency and now AI endpoints.
Spider has access to endpoints on the broader internet through Hypergrid.
Spider learns from your requests by storing your requests and the responses from LLMs so that it becomes smarter and better able to serve you as you use it more.
As Spider's knowledge and capabilities grow through your use, its intelligence will also grow as it will be able to hook up into the APIs of all the major LLM providers, not to mention open source models.
Want to maximize Spider's intelligence?
Use the best model of the day.
Want to have privacy?
Use an open source model running locally.
Spider isn't tied to a specific lab's models and so you don't have to feel bad that you are using a substandard model.
You can always use the best closed-source model or the best open source model that you can run.

[Original gist on GitHub](https://gist.github.com/nick1udwig/147827a2d7d4f432ed186f6b2085a939)
