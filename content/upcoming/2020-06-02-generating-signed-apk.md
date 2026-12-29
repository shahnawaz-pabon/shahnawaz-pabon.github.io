---
template: post
title:  'React Native Signed APK'
featuredImage: '../featuredImages/react-native.png'
date: '2020-06-02'
author: 'Shahnawaz Hossan'
profileUrl: 'https://github.com/shahnawaz-pabon'
category:
  - ReactNative
tags: 
  - react-native
  - android
---

We need to generate a signed release apk in order to distribute our android application through **[Google Play Store](https://play.google.com/store)**. So we will see the process in 4 steps.

<h3 class="prose-accent">#:aerial_tramway: Generating a Signing Key</h3>

By using **`keytool`**, we can generate a private signing key in this way:

```bash
$ keytool -genkey -v -keystore my-release-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

So it will prompt you for passwords for the keystore and key. After that it will generate **`my-release-key.keystore`** file in your current directory.

<h3 class="prose-accent">#:aerial_tramway: Setting up Gradle Variables</h3>

Fistly, we need to place **`my-release-key.keystore`** file in **`android/app`** directory.
Secondly, we need to edit the **`android/gradle.properties`** and add the following which are going to be global gradle variables.

```bash
MYAPP_RELEASE_STORE_FILE=my-release-key.keystore
MYAPP_RELEASE_KEY_ALIAS=my-key-alias
MYAPP_RELEASE_STORE_PASSWORD=*****
MYAPP_RELEASE_KEY_PASSWORD=*****
```


<h3 class="prose-accent">#:aerial_tramway: Adding signing config to the app's gradle config</h3>

We need to edit **`android/app/build.gradle`** this file and add the following

```groovy
...
android {
    ...
    defaultConfig { ... }
    signingConfigs {
        release {
            storeFile file(MYAPP_RELEASE_STORE_FILE)
            storePassword MYAPP_RELEASE_STORE_PASSWORD
            keyAlias MYAPP_RELEASE_KEY_ALIAS
            keyPassword MYAPP_RELEASE_KEY_PASSWORD
        }
    }
    buildTypes {
        release {
            ...
            signingConfig signingConfigs.release
        }
    }
}
...
```

<h3 class="prose-accent">#:aerial_tramway: Generating the release APK</h3>


