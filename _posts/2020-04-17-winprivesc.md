---
layout: post
title: Windows Privilege Escalation
---

### Service Exploits
#### 1. Unquoted Service Path

#### 2. Insecure Service Permissions
- Download: <https://xor.cat/2017/09/05/sysinternals-accesschk-accepteula/>

~~~
accesschk.exe -uwcqv "Authenticated Users" * /accepteula
~~~

#### 3. Weak Registry Permissions

#### 4. Insecure Service Properties

#### 5. DLL Hijacking
<https://pentestlab.blog/2017/03/27/dll-hijacking/>

### Bypassing UAC
<https://enigma0x3.net/2016/07/22/bypassing-uac-on-windows-10-using-disk-cleanup/>
<https://github.com/hfiref0x/UACME>

### Registry Exploits
#### 3. Abusing Token Privileges
<https://github.com/hatRiot/token-priv>

### Potato Exploits

#### 1. Hot Potato
<https://foxglovesecurity.com/2016/01/16/hot-potato/>

#### 2. Rotten Potato

#### 3. Juicy Potato
<https://ohpe.it/juicy-potato/>
<https://ohpe.it/juicy-potato/CLSID/>


#### RunAs
HTB Access


### Kernel Exploits
- <https://github.com/SecWiki/windows-kernel-exploits>

### General References
- <https://guif.re/windowseop>
- <http://www.fuzzysecurity.com/tutorials/16.html>
- <https://github.com/phackt/pentest/tree/master/privesc>
- <https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/Methodology%20and%20Resources/Windows%20-%20Privilege%20Escalation.md>
- <https://lolbas-project.github.io/#>
- <https://pentest.blog/windows-privilege-escalation-methods-for-pentesters/>