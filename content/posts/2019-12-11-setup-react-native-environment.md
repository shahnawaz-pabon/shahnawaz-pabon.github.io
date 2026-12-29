---
template: post
title: 'Setup React Native environment on Ubuntu'
featuredImage: '../featuredImages/react-native-setup.png'
date: '2019-12-11'
author: 'Shahnawaz Hossan'
profileUrl: 'https://github.com/shahnawaz-pabon'
category:
    - ReactNative
tags: 
    - react-native
    - ubuntu
    - android
---

### #:flashlight: Install node and npm {#install-node-and-npm}

**#:boat: Using Ubuntu**

```bash
$ sudo apt install curl
$ curl -sL https://deb.nodesource.com/setup_10.x | sudo -E bash -
$ sudo apt-get install -y nodejs
$ node -v
v10.17.0
$ npm -v
6.11.3
```

**#:boat: Using Debian, as root**

```bash
$ curl -sL https://deb.nodesource.com/setup_10.x | bash -
$ sudo apt-get install -y nodejs
```

### #:flashlight: Install react-native-cli {#install-react-native-cli}

```bash
$ sudo npm install -g react-native-cli
$ react-native --version
react-native-cli: 2.0.1
```

### #:flashlight: Setup Android development environment {#setup-android-development-environment}

**[Download android studio](https://developer.android.com/studio/index.html)**. In my case downloaded file's name was `android-studio-ide-191.6010548-linux.tar.gz` and I kept it into my home directory. Then follow these steps

```bash
$ cd ~
$ tar xvzf android-studio-ide-191.6010548-linux.tar.gz
$ cd android-studio/bin/
$ ./studio.sh
```

After completing the installation of android studio, you need to install these from android studio.

- **Android SDK**
- **Android SDK Platform**
- **Android Virtual Device**

To do that just go to `Appearance & Behavior → System Settings → Android SDK` from android studio and select your SDK platform and install.

Then you need to set up `ANDROID_HOME` environment variables in order to build react native apps with native code. Now edit your `.bashrc` file and add these lines into it.

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

After adding those lines save it and run `source .bashrc` via terminal to keep running source to get the aliases working in any new login terminal instances.

```bash
$ source .bashrc
```

### #:flashlight: Install java on your Ubuntu system {#install-java-on-your-ubuntu-system}

```bash
$ sudo apt update
$ sudo apt install default-jdk
$ java -version
# Output
openjdk version "11.0.4" 2019-07-16
OpenJDK Runtime Environment (build 11.0.4+11-post-Ubuntu-1ubuntu218.04.3)
OpenJDK 64-Bit Server VM (build 11.0.4+11-post-Ubuntu-1ubuntu218.04.3, mixed mode, sharing)
```

So you have successfully installed `java` on your `Ubuntu` system. My version was `Ubuntu 18.04.3 LTS`. At this point you are all set of working with react-native.

### #:flashlight: Test your first react-native app {#test-your-first-react-native-app}

First connect your android phone with a usb. Then run these commands

```bash
$ react-native init testReactApp
$ cd testReactApp/
$ react-native start
```

Open another terminal, go to testReactApp's directory and run this command:

```bash
$ react-native run-android
```

After a while, you will see your running app into your android phone.

<div align='center'><h3> ~ Good Luck and Have fun #:snowman: ~ </h3></div>
