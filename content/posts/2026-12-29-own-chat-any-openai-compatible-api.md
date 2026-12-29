---
template: post
title: "Own Chat: One Chat App for Ollama, OpenRouter and Any OpenAI-Compatible API"
featuredImage: "../featuredImages/own-chat.png"
date: "2026-12-29"
author: "Shahnawaz Hossan"
profileUrl: "https://github.com/shahnawaz-pabon"
category:
  - AI
tags:
  - own-chat
  - ollama
  - openrouter
  - docker
description: "Run Own Chat in the browser, with Docker or with npx, then connect it to Ollama on your own computer, OpenRouter, LM Studio, DeepSeek or vLLM."
---

I published [Own Chat](https://github.com/shahnawaz-pabon/own-chat), an open-source chat app for any OpenAI-compatible API. You bring your own key or your own server. There is no account and no tracking, and your chats stay in your browser.

This guide shows how to start the app, how to run a model on your own computer with Ollama, and how to connect other providers.

![A chat in Own Chat with a formula, a table and highlighted code](../images/own-chat/chat-light.png)

## Choose how to run it

You do not need Node.js. It is only one of three ways to run the app:

| Way | What you need | Good for |
| --- | --- | --- |
| [Browser](#in-the-browser) | Nothing | Trying it with OpenRouter or DeepSeek |
| [Docker](#with-docker) | Docker | Local models without installing Node.js |
| [npx](#with-npx) | Node.js 20 or later | Local models, with one command |

In the terminal windows below, **Copy** takes only the commands, so you can paste them straight into your own terminal.

### In the browser

Open [shahnawaz-pabon.github.io/own-chat](https://shahnawaz-pabon.github.io/own-chat/) and choose a provider. There is nothing to install.

This works well for providers on the internet. For a model on your own computer, Docker or npx is usually easier, because Ollama already accepts apps that run on `localhost`.

### With Docker

Install [Docker](https://docs.docker.com/get-started/get-docker/), then run:

```bash
$ docker run -d --name own-chat -p 127.0.0.1:4141:8080 ghcr.io/shahnawaz-pabon/own-chat
```

Open [localhost:4141](http://localhost:4141). To stop the app, and to start it again later:

```bash
$ docker stop own-chat
```

```bash
$ docker start own-chat
```

### With npx

With [Node.js](https://nodejs.org) 20 or later, one command starts the app and opens it in your browser:

```bash
$ npx own-chat --open
```

The app runs at [localhost:4141](http://localhost:4141), and only your computer can reach it. Press `Ctrl+C` in the terminal to stop it. If that port is taken, choose another one:

```bash
$ npx own-chat --open --port 4242
```

Browsers store chats separately for each address, so use the same port each time.

## Run a local model with Ollama

[Ollama](https://ollama.com) runs models on your own computer. It needs no key, and your messages do not leave your machine when you use a local model.

### 1. Install Ollama

**macOS and Windows:** download the app from [ollama.com/download](https://ollama.com/download) and open it. It then runs in the background.

**Linux:** use the official install script:

```bash
$ curl -fsSL https://ollama.com/install.sh | sh
```

### 2. Download a model

`llama3.2` is a 2 GB download:

```bash
$ ollama pull llama3.2
```

For an older or smaller computer, try the 1.3 GB version instead:

```bash
$ ollama pull llama3.2:1b
```

Check that the model is there:

```bash
$ ollama list
```

If Ollama says it cannot connect, it is not running. Open the Ollama app, or run `ollama serve` and leave that terminal open.

### 3. Connect Own Chat

1. Start Own Chat with Docker or npx, and open [localhost:4141](http://localhost:4141).
2. Choose **Ollama**. The address `http://localhost:11434/v1` is already filled in.
3. Select **Test connection**, then pick your model.
4. Select **Connect** and send your first message.

![The first screen of Own Chat, with a choice of OpenRouter, Ollama, LM Studio and a custom server](../images/own-chat/setup.png)

### Run both with Docker

If you would rather not install Ollama either, Docker can run it next to Own Chat. If you already started Own Chat or Ollama on this computer, stop them first, because both setups use the same ports.

```bash
$ mkdir -p own-chat
$ cd own-chat
$ curl -fsSLO https://raw.githubusercontent.com/shahnawaz-pabon/own-chat/main/docker-compose.yml
$ docker compose --profile ollama up -d
$ docker compose exec ollama ollama pull llama3.2
```

Then open [localhost:4141](http://localhost:4141) and connect to Ollama as above.

### Use Ollama from the public site

Ollama refuses websites it does not know. To use it from the public Own Chat site, allow that address, then restart Ollama.

**Linux**, when Ollama runs as a service:

```bash
$ sudo mkdir -p /etc/systemd/system/ollama.service.d
$ printf '[Service]\nEnvironment="OLLAMA_ORIGINS=https://shahnawaz-pabon.github.io"\n' | sudo tee /etc/systemd/system/ollama.service.d/origins.conf
$ sudo systemctl daemon-reload
$ sudo systemctl restart ollama
```

**macOS:** run this, then quit Ollama and open it again:

```bash
$ launchctl setenv OLLAMA_ORIGINS "https://shahnawaz-pabon.github.io"
```

**Windows:** run this in PowerShell, then quit Ollama from the taskbar and open it again:

```powershell
setx OLLAMA_ORIGINS "https://shahnawaz-pabon.github.io"
```

Your browser may also ask for permission to reach your local network. Some browsers block it completely. If yours does, use Docker or npx.

## Connect other providers

Choose a provider when the app first starts, or add one later under **Settings → Connections**. **Test connection** tells you what is wrong if it does not work.

### OpenRouter

OpenRouter gives you hundreds of models with one key, including free ones.

1. Create a key at [openrouter.ai/settings/keys](https://openrouter.ai/settings/keys).
2. In Own Chat, choose **OpenRouter** and paste the key.
3. Select **Test connection** and pick a model. The free ones end in `:free`.

Free models may log your messages or train on them, so do not send them anything private.

### DeepSeek

1. Create a key at [platform.deepseek.com/api_keys](https://platform.deepseek.com/api_keys).
2. Choose **Custom server** and enter `https://api.deepseek.com` as the address.
3. Paste the key, select **Test connection** and pick a model.

### LM Studio

Load a model in LM Studio. Then open the **Developer** tab, start the server and turn on **CORS** under **Server Settings**. You can also do it from the terminal:

```bash
$ lms server start --cors
```

In Own Chat, choose **LM Studio** and test the connection.

### vLLM

Start vLLM with the address of Own Chat in its allowed origins. Replace the model with the one you want:

```bash
$ vllm serve Qwen/Qwen3-0.6B --allowed-origins '["http://localhost:4141"]'
```

Then choose **Custom server** and enter `http://localhost:8000/v1`.

### Anything else

Choose **Custom server** and enter the provider's OpenAI-compatible address, which often ends in `/v1`. Your browser talks to the provider directly, so the provider must allow requests from browsers.

## If something does not work

| Problem | What to do |
| --- | --- |
| The server "is running, but it does not allow this site" | Allow the address of Own Chat, as shown above for Ollama, LM Studio and vLLM. |
| "Your browser blocked an insecure address" | The public site cannot reach plain `http://` servers elsewhere. Use an `https://` address, or run the app with Docker or npx. |
| "You have reached a rate limit" | Free OpenRouter models have limits and are often busy. Wait a little, or try another model. |
| Your chats are gone | `localhost:4141` and `127.0.0.1:4141` store chats separately. Go back to the address you used before. |
| The app asks for your key again | Keys are forgotten when you close the tab. Turn on **Remember me** to keep one. |

## Where your data goes

- **Chats and settings** stay in your browser. The app has no server that receives them.
- **Messages** go straight to the provider you choose, and its privacy policy applies.
- **Keys** are forgotten when you close the tab. With **Remember me**, they are stored unencrypted in that browser until you delete them.

Own Chat is open source under the MIT license. The code is [on GitHub](https://github.com/shahnawaz-pabon/own-chat), and you can [open an issue](https://github.com/shahnawaz-pabon/own-chat/issues) if you find a problem.
