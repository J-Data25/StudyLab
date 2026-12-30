import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
process.env.TZ='Europe/Madrid'
const root=process.argv[2]||'.',base=pathToFileURL(root+'/index.html')
global.DOMMatrix=class{}
const pdf=await import(new URL('pdf.min.mjs',base))
const samples=["JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSCj4+CmVuZG9iagoyIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMSAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjMgMCBvYmoKPDwKL0NvbnRlbnRzIDggMCBSIC9NZWRpYUJveCBbIDAgMCA3MjAgNzIwIF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago0IDAgb2JqCjw8Ci9Db250ZW50cyA5IDAgUiAvTWVkaWFCb3ggWyAwIDAgNzIwIDcyMCBdIC9QYXJlbnQgNyAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKNSAwIG9iago8PAovUGFnZU1vZGUgL1VzZU5vbmUgL1BhZ2VzIDcgMCBSIC9UeXBlIC9DYXRhbG9nCj4+CmVuZG9iago2IDAgb2JqCjw8Ci9BdXRob3IgKGFub255bW91cykgL0NyZWF0aW9uRGF0ZSAoRDoyMDAwMDEwMTAwMDAwMCswMCcwMCcpIC9DcmVhdG9yIChhbm9ueW1vdXMpIC9LZXl3b3JkcyAoKSAvTW9kRGF0ZSAoRDoyMDAwMDEwMTAwMDAwMCswMCcwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0gXChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0ICh1bnNwZWNpZmllZCkgL1RpdGxlICh1bnRpdGxlZCkgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Db3VudCAyIC9LaWRzIFsgMyAwIFIgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMjExCj4+CnN0cmVhbQpHYXJXMTBha2lQJ1NMW1tgSnMuWlMjMz0iVE1ybWk/KFQuTywjJiwxLmVySSxNaDZPI2dpMyNFSTArUFI9QyIjSFVpPGdMTF4qLEtkOGhqS0pAIXNvPmVFa2UpTFlbUzNHXHFQQHEsZlpEMERdQDcoL1EiI3M6S1lEOnJQa1osaTo8Qm0sMG1kZVFgXSlvalxLMEhOJylhSm1sWmg0YU9sRTZVJl1JaDpvbm9FKFwiUkA2Y1tDcyguM0I1TC9sOTkwVm5IU1k2LE8zSiZsMUlnJ34+ZW5kc3RyZWFtCmVuZG9iago5IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDE0NQo+PgpzdHJlYW0KR2FwQEVZbVM/NSY0SERDYEBIcDpdVG9oLSdzcFRENUhwWHM6aVxRakx1QDA7TUA7VjdhIlRpWU9XUk1WUEhxZStaOj4tRkZxTyslQ0slcUVWX04tTSJ1TltOTkVpV0AwRE5XM2BcUi1qKklISCphW3AlZmdVbDE1cD02J19aYFphY2trPW1HbylaJz4rbWZ+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDEwCjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMDkyIDAwMDAwIG4gCjAwMDAwMDAxOTkgMDAwMDAgbiAKMDAwMDAwMDM5MiAwMDAwMCBuIAowMDAwMDAwNTg1IDAwMDAwIG4gCjAwMDAwMDA2NTMgMDAwMDAgbiAKMDAwMDAwMDkxNCAwMDAwMCBuIAowMDAwMDAwOTc5IDAwMDAwIG4gCjAwMDAwMDEyODAgMDAwMDAgbiAKdHJhaWxlcgo8PAovSUQgCls8MWMxNzgxOThmYmRmYTUxYjI1OTk1ZDg5ZDQxMDIwNDM+PDFjMTc4MTk4ZmJkZmE1MWIyNTk5NWQ4OWQ0MTAyMDQzPl0KJSBSZXBvcnRMYWIgZ2VuZXJhdGVkIFBERiBkb2N1bWVudCAtLSBkaWdlc3QgKG9wZW5zb3VyY2UpCgovSW5mbyA2IDAgUgovUm9vdCA1IDAgUgovU2l6ZSAxMAo+PgpzdGFydHhyZWYKMTUxNQolJUVPRgo=", "JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSCj4+CmVuZG9iagoyIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMSAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjMgMCBvYmoKPDwKL0NvbnRlbnRzIDggMCBSIC9NZWRpYUJveCBbIDAgMCA3MjAgNzIwIF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago0IDAgb2JqCjw8Ci9Db250ZW50cyA5IDAgUiAvTWVkaWFCb3ggWyAwIDAgNzIwIDcyMCBdIC9QYXJlbnQgNyAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKNSAwIG9iago8PAovUGFnZU1vZGUgL1VzZU5vbmUgL1BhZ2VzIDcgMCBSIC9UeXBlIC9DYXRhbG9nCj4+CmVuZG9iago2IDAgb2JqCjw8Ci9BdXRob3IgKGFub255bW91cykgL0NyZWF0aW9uRGF0ZSAoRDoyMDAwMDEwMTAwMDAwMCswMCcwMCcpIC9DcmVhdG9yIChhbm9ueW1vdXMpIC9LZXl3b3JkcyAoKSAvTW9kRGF0ZSAoRDoyMDAwMDEwMTAwMDAwMCswMCcwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0gXChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0ICh1bnNwZWNpZmllZCkgL1RpdGxlICh1bnRpdGxlZCkgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Db3VudCAyIC9LaWRzIFsgMyAwIFIgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMTgwCj4+CnN0cmVhbQpHYXJXMTBiMiZTJHE5b15pZkNsT090KEROLGFeWGghW19uYDp0JkhfNVRIRHBAUj8+KyYsdVNsPkY3SHBoKihvV19YVjVINCZDVFFYVFM3KztIKiZYPSo0YDFQNiM3XUhBM086L1hTRCxmIzEqRmBmYWclMjt1PklIKS47I0tIUE4hTjVHPT9nSEZhLDNjJ1ZhNUkjVG5CXVdjLUVLcXElVVReOiw7cGMkdFJQLFgmM3Nifj5lbmRzdHJlYW0KZW5kb2JqCjkgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMTU5Cj4+CnN0cmVhbQpHYXBARl8kXCU1JjRIIWNNRS5cbFJbJi1lLmQvO3RFSVZAaj0sRjtAQUNMUmYnY0BpMF9oMCxCLTFwTF8hR0JGTzh0WjpdJDFiYjcjQCtjQ0c1QThyaUhURCQkKEUmbi0vMU8/Xz5QLz1kNW4sJDBIRSRqPDNmSiZJM2lbOiheQHNMIlYzPW5IJnUoLmhoJ2JEaD4yXWokaCkxYjkpfj5lbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCAxMAowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwNjEgMDAwMDAgbiAKMDAwMDAwMDA5MiAwMDAwMCBuIAowMDAwMDAwMTk5IDAwMDAwIG4gCjAwMDAwMDAzOTIgMDAwMDAgbiAKMDAwMDAwMDU4NSAwMDAwMCBuIAowMDAwMDAwNjUzIDAwMDAwIG4gCjAwMDAwMDA5MTQgMDAwMDAgbiAKMDAwMDAwMDk3OSAwMDAwMCBuIAowMDAwMDAxMjQ5IDAwMDAwIG4gCnRyYWlsZXIKPDwKL0lEIApbPDFjMTc4MTk4ZmJkZmE1MWIyNTk5NWQ4OWQ0MTAyMDQzPjwxYzE3ODE5OGZiZGZhNTFiMjU5OTVkODlkNDEwMjA0Mz5dCiUgUmVwb3J0TGFiIGdlbmVyYXRlZCBQREYgZG9jdW1lbnQgLS0gZGlnZXN0IChvcGVuc291cmNlKQoKL0luZm8gNiAwIFIKL1Jvb3QgNSAwIFIKL1NpemUgMTAKPj4Kc3RhcnR4cmVmCjE0OTgKJSVFT0YK", "JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSCj4+CmVuZG9iagoyIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMSAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjMgMCBvYmoKPDwKL0NvbnRlbnRzIDggMCBSIC9NZWRpYUJveCBbIDAgMCA3MjAgNzIwIF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago0IDAgb2JqCjw8Ci9Db250ZW50cyA5IDAgUiAvTWVkaWFCb3ggWyAwIDAgNzIwIDcyMCBdIC9QYXJlbnQgNyAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKNSAwIG9iago8PAovUGFnZU1vZGUgL1VzZU5vbmUgL1BhZ2VzIDcgMCBSIC9UeXBlIC9DYXRhbG9nCj4+CmVuZG9iago2IDAgb2JqCjw8Ci9BdXRob3IgKGFub255bW91cykgL0NyZWF0aW9uRGF0ZSAoRDoyMDAwMDEwMTAwMDAwMCswMCcwMCcpIC9DcmVhdG9yIChhbm9ueW1vdXMpIC9LZXl3b3JkcyAoKSAvTW9kRGF0ZSAoRDoyMDAwMDEwMTAwMDAwMCswMCcwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0gXChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0ICh1bnNwZWNpZmllZCkgL1RpdGxlICh1bnRpdGxlZCkgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Db3VudCAyIC9LaWRzIFsgMyAwIFIgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMjI2Cj4+CnN0cmVhbQpHYXJXMmJtTTxBJjs5TDlgPm1EcUQ+TjhwI15aJVlEblR1OVs3OGxHQ2dzJG88KWFFPkAyOyU9Rz1FYE9VTCVcKWkxUj46LkIhPUUkPDpYUG9HTDA0OG1LJzM8SztLdTZdWT5WKixbWiZoWz5ESCVYOXNibjBCIis3NUQ7I3BTQzZ0KF5PRGZNSlhGVzNkSDohT18oRStMTVInQExZaSI6LyYjSCoxaEVNZGYoZT8+OS1QJl1YTlpXW0tPRl9mQ2szYEdEK0BtM1Bfb19vJkBxUSJdV1VLSCRgYlhIOko5Un4+ZW5kc3RyZWFtCmVuZG9iago5IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDE2MQo+PgpzdHJlYW0KR2FwQEZdYWhuNSY7MF5AS2gjTiEzTFVBWDg3YzZtW09yXy5YLm9NazhgKmwjI1srSEVsXVkiPTxWMT5LSi9kTnItZFcjWks2NDw1JXVmO29TYzVRZzBOU0RmMyc4Rk80OlJiQWVLcWozSU4iMCVATEtKWD1jMS9SX1BbSEpfZVpDLSlTRjxmX2BkXW5fTnQkQ3BdRV5mLEJSOjUyXmVBfj5lbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCAxMAowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwNjEgMDAwMDAgbiAKMDAwMDAwMDA5MiAwMDAwMCBuIAowMDAwMDAwMTk5IDAwMDAwIG4gCjAwMDAwMDAzOTIgMDAwMDAgbiAKMDAwMDAwMDU4NSAwMDAwMCBuIAowMDAwMDAwNjUzIDAwMDAwIG4gCjAwMDAwMDA5MTQgMDAwMDAgbiAKMDAwMDAwMDk3OSAwMDAwMCBuIAowMDAwMDAxMjk1IDAwMDAwIG4gCnRyYWlsZXIKPDwKL0lEIApbPDFjMTc4MTk4ZmJkZmE1MWIyNTk5NWQ4OWQ0MTAyMDQzPjwxYzE3ODE5OGZiZGZhNTFiMjU5OTVkODlkNDEwMjA0Mz5dCiUgUmVwb3J0TGFiIGdlbmVyYXRlZCBQREYgZG9jdW1lbnQgLS0gZGlnZXN0IChvcGVuc291cmNlKQoKL0luZm8gNiAwIFIKL1Jvb3QgNSAwIFIKL1NpemUgMTAKPj4Kc3RhcnR4cmVmCjE1NDYKJSVFT0YK", "JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSCj4+CmVuZG9iagoyIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMSAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjMgMCBvYmoKPDwKL0NvbnRlbnRzIDcgMCBSIC9NZWRpYUJveCBbIDAgMCA3MjAgNzIwIF0gL1BhcmVudCA2IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago0IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgNiAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjUgMCBvYmoKPDwKL0F1dGhvciAoYW5vbnltb3VzKSAvQ3JlYXRpb25EYXRlIChEOjIwMDAwMTAxMDAwMDAwKzAwJzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMDAwMTAxMDAwMDAwKzAwJzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKHVudGl0bGVkKSAvVHJhcHBlZCAvRmFsc2UKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0NvdW50IDEgL0tpZHMgWyAzIDAgUiBdIC9UeXBlIC9QYWdlcwo+PgplbmRvYmoKNyAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCA3Nwo+PgpzdHJlYW0KR2FwUWgwRT1GLDBVXEgzVFxwTllUXlFLaz90Yz5JUCw7VyNVMV4yM2loUEVNX05oJCxBPiE9SFRPOCdxN0IkWDE+UkZeOUdgMyVrfj5lbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA4CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMDkyIDAwMDAwIG4gCjAwMDAwMDAxOTkgMDAwMDAgbiAKMDAwMDAwMDM5MiAwMDAwMCBuIAowMDAwMDAwNDYwIDAwMDAwIG4gCjAwMDAwMDA3MjEgMDAwMDAgbiAKMDAwMDAwMDc4MCAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9JRCAKWzwxYzE3ODE5OGZiZGZhNTFiMjU5OTVkODlkNDEwMjA0Mz48MWMxNzgxOThmYmRmYTUxYjI1OTk1ZDg5ZDQxMDIwNDM+XQolIFJlcG9ydExhYiBnZW5lcmF0ZWQgUERGIGRvY3VtZW50IC0tIGRpZ2VzdCAob3BlbnNvdXJjZSkKCi9JbmZvIDUgMCBSCi9Sb290IDQgMCBSCi9TaXplIDgKPj4Kc3RhcnR4cmVmCjk0NgolJUVPRgo="]
const files=[1,2,3,4].map(i=>new File([Buffer.from(samples[i-1],'base64')],'Tema'+i+'.pdf'))
const js=[...fs.readFileSync(base,'utf8').matchAll(/script src="([^"]+)"/g)].map(m=>new vm.Script(fs.readFileSync(root+'/'+m[1],'utf8'),{filename:m[1]}))
let seed=1234567
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
function app(data=new Map(),scope='',remote=null,legacy=true){
 const handlers={}
 let now=Date.parse('2026-12-29T10:00:00+01:00'),cache={}
 class Time extends Date{constructor(...a){super(...(a.length?a:[now]))}static now(){return now}}
 const noop=()=>{},classList={toggle:noop,contains:()=>false}
 const el=id=>cache[id]??={style:{setProperty:noop},classList,setAttribute:noop,getAttribute:noop,showModal(){this.open=true},close(){this.open=false}}
 const context=vm.createContext({Date:Time,Math:Object.assign(Object.create(Math),{random:rand}),URL,crypto,console,location:base,AbortSignal,fetch:remote,Uint8Array,fixtures:files,pdf,
 document:{getElementById:el,documentElement:{classList},body:{classList}},window:{studyProfile:scope,addEventListener:(k,fn)=>handlers[k]=fn},handlers,localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)},confirm:()=>true,scrollTo:noop,setTimeout:noop,setInterval:noop,clearTimeout:noop,FormData:function(a){return Object.entries(a)}})
 for(const s of js)s.runInContext(context)
 const run=s=>vm.runInContext(s,context)
 run("reader=pdf");if(legacy&&!scope)run("if(!raw&&!timer)db.subjects=['SQL','Python','Business Intelligence','Inglés']")
 const submit=(extra={})=>{
 const f={subject:'SQL',note:'',...Object.fromEntries([...el('modal').innerHTML.matchAll(/input name="(.*?)" value="(.*?)"/g)].map(m=>[m[1],m[2]])),...extra}
 el('form').onsubmit({preventDefault:noop,target:f})
 }
 return {run,data,el,submit,advance:n=>now+=n*1000,start:()=>run("startBlock({subject:'SQL',topic:'JOIN'},1500)")}
}
let ok=0,bad=0
async function test(name,f){try{await f(app());ok++;console.log('OK',name)}catch(e){bad++;console.log('FALLO',name,e.message.slice(0,200),e.stack.split('\n')[1])}}
const exam="addLesson('Tema SQL',['Una consulta permite seleccionar datos de varias tablas. La clave primaria identifica cada registro de una tabla.']);mode='written';quantity=1;beginExam()"
const answer="quiz.draft='Ejemplo';reveal();advance(true)"
await test('45 min con 5 de pausa y 10 de distracción',({start,run,advance,submit})=>{
 start();advance(1200);run("switchMode('pause')");advance(300);run("switchMode('focus')");advance(600);run("switchMode('lost')");advance(600);run("finish()");submit()
 assert.equal(run('stats(db.sessions).focus'),1800);assert.equal(run('stats(db.sessions).concentration'),75);assert.equal(run('timer'),null);assert.equal(run('Growth.profile(db.sessions).coins'),10)
})
await test('Cerrar y reabrir en pausa',({start,run,advance,data})=>{start();advance(780);run("switchMode('pause')");let b=app(data);b.advance(6000);assert.equal(b.run('net(clock(timer,Date.now()))'),780)})
await test('Dos pestañas, impedir sobreescritura',({data,start})=>{const b=app(data);start();assert.equal(b.run('setTimer(null)'),false);assert.ok(data.has('studylab.v1.timer'))})
await test('Rechazar tiempo imposible y nota imposible',({run,submit})=>{run('entry()');submit({topic:'SQL',total:3,pause:4});submit({topic:'SQL',right:6,questions:5});assert.equal(run('db.sessions.length'),0)})
await test('Semana y cambio de año',({run})=>{assert.equal(run("monday('2027-01-01')"),'2026-12-28');assert.equal(run("monday('2027-01-04')"),'2027-01-04')})
await test('Tres PDF de texto, uno sin texto, páginas, resumen y 90 exámenes',async({run})=>{
 await run('readFiles(fixtures)');console.log('PDF',run('[documents.map(d=>[d.name,d.pages,d.rows.length]),errors]'))
 assert.equal(run('documents.length'),3);assert.equal(run('errors.length'),1)
 assert.ok(run('documents.every(d=>Learn.summary(d,3).some(q=>q.page===2))'))
 for(const m of ['test','oral','written'])for(let j=0;j<30;j++){
 const qs=run("mode='"+m+"';quantity=3;beginExam();quiz.qs")
 assert.equal(new Set(qs.map(q=>q.name)).size,3)
 for(const q of qs){assert.ok(run('documents').find(d=>d.name===q.name).rows.some(x=>x.text===q.text&&x.page===q.page))
 if(m==='test'){assert.equal(q.options.filter(x=>x===q.answer).length,1);run('reveal(quiz.qs[quiz.answers.length].options.indexOf(quiz.qs[quiz.answers.length].answer));advance()')}
 else run(answer)}
 assert.equal(run('mistakes().length'),0)
 }
})
await test('Guardar fallos dos veces y repasar',({run})=>{run(exam+";quiz.draft='mal';reveal();advance(false);keepMisses();keepMisses()");assert.equal(run('db.deck.length'),1);run('gradeCard(0,true)');assert.equal(run('db.deck[0].due'),'2026-12-30')})
await test('Cronómetro y examen, guardar juntos una vez',({start,advance,run,submit})=>{start();advance(600);run(exam);advance(300);run(answer+';saveExam()');submit();run('saveExam()');assert.equal(run('db.sessions.length'),1);assert.equal(run('stats(db.sessions).focus'),900);assert.equal(run('db.sessions[0].right'),1)})
await test('Examen abierto, salir a Inicio 20 min y volver',({run,advance})=>{run(exam);advance(30);run('go(0)');advance(1200);run('go(5)');advance(30);run(answer);assert.equal(run('quiz.seconds'),60)})
await test('Guardar examen previo mientras corre otra sesión',({run,advance,start})=>{run(exam);advance(180);run(answer);start();advance(300);run('go(5);saveExam()');assert.equal(run('timer.mode'),'focus')})
await test('Finalizar reloj primero y guardar la nota después',({start,advance,run,submit})=>{start();advance(600);run(exam);advance(300);run(answer+';go(1);finish()');submit();run('modal.close();go(5);saveExam()');if(run('modal.open'))submit();assert.equal(run('stats(db.sessions).focus'),900);assert.equal(run('stats(db.sessions).right'),1)})
await test('Copia JSON con compras y restauración',async({run,submit})=>{run('entry()');submit({topic:'SQL'});run("save(Lua.equip(db,Growth.profile(db.sessions),'flower'));globalThis.copia=JSON.stringify(db);save(initial())");await run('restore({text:async()=>copia})');assert.equal(run('db.closet.owned[0]'),'flower');assert.equal(run('Lua.wallet(db,Growth.profile(db.sessions)).balance'),0)})
await test('Copia dañada, conservar sesiones',async({run,submit})=>{run('entry()');submit({topic:'SQL'});await run("restore({text:async()=>'incompleta'})");assert.equal(run('db.sessions.length'),1)})
await test('Metas, completar exactamente 15 minutos',({run,start,advance,submit})=>{run("save({...db,plans:[{subject:'SQL',topic:'JOIN',start:day(),end:shift(day(),7),minutes:120}]})");start();advance(900);run('finish()');submit();assert.equal(run('Agenda.schedule(db,day())[0].block'),0)})
await test('Reabrir reloj corrupto sin perder historial',({run,submit,data})=>{run('entry()');submit({topic:'SQL'});data.set('studylab.v1.timer','{"mode":"focus"}');const b=app(data);assert.equal(b.run('timer'),null);assert.equal(b.run('db.sessions.length'),1)})
await test('Reloj, 30 min más una pausa de 25 horas',({start,advance,run,submit})=>{start();advance(1800);run("switchMode('pause')");advance(90000);run('finish()');submit();assert.equal(run('stats(db.sessions).focus'),1800);assert.equal(run('stats(db.sessions).pause'),90000)})
await test('Ocultar un examen 8 minutos',({run,advance})=>{run(exam);advance(45);run('document.hidden=true;handlers.visibilitychange?.()');advance(480);run('document.hidden=false;handlers.visibilitychange?.()');advance(15);run(answer);assert.equal(run('quiz.seconds'),60)})
await test('Restauración con reloj abierto en otra pestaña',async({data,run,submit})=>{run('entry()');submit({topic:'SQL'});app(data).start();await run('restore({text:async()=>JSON.stringify(initial())})');assert.equal(run('db.sessions.length'),1)})
await test('Copia durante examen sin guardar',async({run,submit})=>{run('entry()');submit({topic:'SQL'});run(exam);await run('restore({text:async()=>JSON.stringify(initial())})');assert.equal(run('db.sessions.length'),1)})
await test('Modo de ejemplo aislado del historial',({run,submit})=>{run('entry()');submit({topic:'SQL'});run('modal.close();globalThis.snapshot=JSON.stringify(db);toggleDemo();openLua(1);toggleDemo()');assert.ok(run('snapshot===JSON.stringify(db)'))})
await test('Renombrar asignatura actualiza metas e historial',({run,submit})=>{run('entry()');submit({topic:'JOIN'});run("save({...db,plans:[{subject:'SQL',topic:'JOIN',start:day(),end:day(),minutes:30}]});editSubject(0)");submit({name:'Bases de datos'});assert.equal(run('db.plans[0].subject'),'Bases de datos');assert.equal(run('db.sessions[0].subject'),'Bases de datos')})
await test('Cambio de hora de marzo y octubre en Madrid',({run})=>{assert.equal(run("shift('2026-03-29',1)"),'2026-03-30');assert.equal(run("shift('2026-10-25',1)"),'2026-10-26')})
await test('500 sesiones aleatorias con pausas y distracciones',({start,advance,run})=>{start();for(let i=0;i<500;i++){let f=20+Math.floor(rand()*3600),p=Math.floor(rand()*1200),d=Math.floor(rand()*500);run("timer={...timer,total:0,pause:0,lost:0,stamp:Date.now(),mode:'focus'};localStorage.setItem(TKEY,JSON.stringify(timer))");advance(f);run("switchMode('pause')");advance(p);run("switchMode('lost')");advance(d);assert.equal(run('net(clock(timer,Date.now()))'),f)}})
await test('Cofre, guardado y recarga',({run,start,advance,submit,data})=>{
 start();advance(900);run('finish()');submit();run('modal.close();openLua(4);decorate(-1);modal.close();decorate(1,1);decorate(-1)')
 const b=app(data);assert.equal(b.run('db.room.days.length'),1);assert.equal(b.run('db.room.choices[1]'),1);assert.equal(b.run('db.sessions.length'),1)
})
await test('El ejemplo no modifica el refugio real',({run,data})=>{
 const before=data.get('studylab.v1')
 run('toggleDemo();openLua(4);decorate(0,1)');assert.equal(run('demoRoom.choices[0]'),1);run('toggleDemo()');assert.equal(data.get('studylab.v1'),before)
})
await test('Aviso diario solo una vez',({run,el})=>{
 run("reminderDialog();setReminder('00:00');checkStudyTime()");assert.ok(el('modal').open);run("modal.close();checkStudyTime()");assert.ok(!el('modal').open)
})
await test('Detalle de día y recorrido',({run,el})=>{
 run("go(8);activityDay(day())");assert.ok(el('modal').innerHTML.includes('Sin sesiones'));run("tour(2)");assert.ok(el('modal').innerHTML.includes('Mi refugio'))
})
await test('Cancelar salida conserva la nota pendiente',({run})=>{
 run(exam);run(answer+';confirm=()=>false;endQuiz()');assert.ok(run('quiz?.done'))
})
await test('Examen al reanudar tras una pausa',({start,advance,run,submit})=>{
 start();advance(120);run("switchMode('pause')");advance(300);run(exam);advance(180);run(answer+';saveExam()');submit();assert.equal(run('stats(db.sessions).focus'),300)
})
await test('Cancelar reanudación no inicia el examen',({start,run})=>{
 start();run("switchMode('lost');confirm=()=>false");run(exam);assert.ok(!run('quiz'));assert.equal(run('timer.mode'),'lost')
})
await test('Renombrado en otra pestaña con reloj en marcha',({data,start})=>{
 const b=app(data);start();b.run('editSubject(0)');b.submit({name:'Bases'});assert.equal(app(data).run('timer?.subject'),'SQL')
})
await test('Restaurar una copia válida tras corrupción local',async()=>{
 const b=app(new Map([['studylab.v1','{']]))
 await b.run("restore({text:async()=>JSON.stringify({...initial(),goal:7200})})");assert.equal(b.run('db.goal'),7200)
})
await test('Una copia con refugio dañado no reemplaza datos',async({run,submit})=>{
 run('entry()');submit({topic:'Consultas'});await run("restore({text:async()=>JSON.stringify({...initial(),room:{days:['2026-02-31'],choices:[2,2,2]}})})");assert.equal(run('db.sessions.length'),1)
})
await test('El modo ejemplo no cuenta tiempo de examen',({run,advance})=>{
 run(exam);advance(10);run('toggleDemo();go(5)');advance(90);run('toggleDemo();go(5)');advance(10);run(answer);assert.equal(run('quiz.seconds'),20)
})
await test('Nota asociada a la asignatura elegida',({start,run,advance,submit})=>{
 start();advance(60);run("examSubject='Python'");run(exam);advance(180);run(answer+';saveExam()');submit({subject:run('quiz.subject')});assert.equal(run('timer?.subject'),'SQL');assert.equal(run('stats(db.sessions).focus'),180)
})
await test('Desglose exacto durante una pausa',({start,advance,run,el})=>{
 start();advance(5);run("switchMode('lost')");advance(9);run("switchMode('pause')");advance(63);run("tick()")
 assert.match(el('breaks').textContent,/Total 1 min 17 s · Pausas 1 min 3 s/);assert.equal(el('watch').textContent,'00:00:05')
})
await test('Bienvenida y personalización inicial',({run,submit,el})=>{
 assert.match(el('modal').innerHTML,/Hola, soy Lúa/);run('db=initial();profileSetup()');submit({alias:'José',topics:'SQL, Inglés',hours:'3.5'})
 assert.equal(run('db.goal'),12600);assert.equal(run('db.subjects.length'),2);assert.match(el('app').innerHTML,/José/)
})
await test('Duplicados en el alta',({run,submit})=>{
 run('profileSetup()');submit({alias:'L',topics:'SQL, sql',hours:'2'});assert.equal(run('raw'),null)
})
await test('Conservar las asignaturas previas',({start,advance,run,submit})=>{
 start();advance(240);run('finish()');submit();run('profileSetup()');submit({alias:'L',topics:'Historia',hours:'2'})
 assert.equal(run('db.subjects.length'),5);assert.equal(run('db.sessions.length'),1)
})
await test('Deshacer borrado y recuperar tras cierre',async({run,submit,data})=>{
 run('skipSetup();entry()');submit({topic:'Consultas'});run('removeEntry(db.sessions[0].id)')
 const b=app(data);assert.equal(b.run('db.sessions.length'),0);await b.run('useSnapshot(0)');assert.equal(b.run('db.sessions[0].topic'),'Consultas')
})
await test('Copia diaria y anterior independientes',({run,advance})=>{
 run('skipSetup();save({...db,goal:7200});save({...db,goal:9000})')
 assert.equal(run('JSON.parse(getSnapshot(DAILY).value).goal'),36000)
 assert.equal(run('JSON.parse(getSnapshot(PREV).value).goal'),7200)
 advance(86400);run('save({...db,goal:1800})');assert.equal(run('JSON.parse(getSnapshot(DAILY).value).goal'),9000)
})
await test('Sin espacio para copias se mantiene el guardado principal',({run})=>{
 run("skipSetup();const set=localStorage.setItem;localStorage.setItem=(k,v)=>{if(k!==KEY)throw Error();set(k,v)}")
 assert.ok(run('save({...db,goal:1800})'));assert.equal(run('JSON.parse(localStorage.getItem(KEY)).goal'),1800)
})
await test('Copia local corrupta descartada',({run,data})=>{
 data.set('studylab.v1.previous','rotura');assert.equal(run('getSnapshot(PREV)'),undefined)
})
await test('Diario voluntario, días 7 y 14, fin de prueba y retirada',({run,advance,data})=>{
 run('skipSetup();go(5)');assert.ok(!data.has('studylab.beta65'))
 run('pilotStart()');advance(6*86400);run('go(7)');advance(7*86400);run('go(2)');advance(86400);run('go(4)')
 assert.equal(run('pilotData().visits.length'),3);assert.ok(run('pilotSummary(pilotData(),db).regreso_dia_14'));run('pilotStop()');assert.ok(!data.has('studylab.beta65'))
})
await test('Informe sin nombres, temas ni notas',({run,submit})=>{
 run('skipSetup();pilotStart();entry()');submit({topic:'Tema confidencial',note:'No compartir'})
 const x=run('JSON.stringify(pilotSummary(pilotData(),db))');assert.doesNotMatch(x,/confidencial|compartir|SQL/);assert.equal(JSON.parse(x).sesiones,1)
})
await test('No recuperar sobre una sesión abierta',async({run,start})=>{
 run('skipSetup();save({...db,goal:1800})');start();await run('useSnapshot(0)');assert.equal(run('db.goal'),1800);assert.ok(run('timer'))
})
await test('Perfil nuevo neutro, sin asignaturas heredadas',({run,submit,el})=>{
 run('db=initial();profileSetup()');assert.equal(run('db.subjects.join()'),'Asignatura');assert.doesNotMatch(el('modal').innerHTML,/SQL|Python|Business Intelligence|Inglés/)
 submit({alias:'Mar',topics:'Física,Química',avatar:'🐉',hours:4});assert.equal(run('db.subjects.join()'),'Física,Química');assert.equal(run('db.avatar'),'🐉')
})
await test('Cambio de la asignatura de ejemplo tras omitir la bienvenida',({run,submit})=>{
 run('db=initial();skipSetup();editSubject()');submit({name:'Historia'});assert.equal(run('db.subjects.join()'),'Historia')
})
await test('Los 66 artículos se dibujan sin referencias ausentes',({run})=>{
 assert.equal(run('Lua.items.length'),66);assert.ok(run("Lua.items.every(it=>!owl(100,{[it.slot]:it}).includes('undefined'))"))
})
await test('Cuatro accesorios simultáneos, sin doble cobro',({run})=>{
 run("globalThis.out=initial();globalThis.rich={coins:300,level:1};for(const id of ['corsair','saber','north','drake'])out=Lua.equip(out,rich,id)")
 assert.equal(run('Lua.wallet(out,rich).balance'),95)
 run("out=Lua.equip(Lua.equip(out,rich,'drake'),rich,'drake')");assert.equal(run('Lua.wallet(out,rich).balance'),95)
 assert.equal(run('Lua.outfit(out,1).pal.id'),'drake')
})
await test('Misiones de 60 y 90 min acumulados',({run,submit})=>{
 for(let i=0;i<3;i++){run('entry()');submit({topic:'Interés',total:30});assert.equal(run('Growth.profile(db.sessions).coins'),10*(i+1))}
})
await test('Tienda, colecciones y cambios de categoría',({run,el})=>{
 run("openLua(1);inspect('drake')");assert.match(el('app').innerHTML,/Reinos de hielo/);assert.match(el('app').innerHTML,/Brasa/)
})
await test('Primera instalación sin perfil preexistente',()=>{
 const user=app(new Map(),'',null,false)
 assert.equal(user.run('db.subjects.join()'),'Asignatura')
 user.run('skipSetup();openLua(1)')
 assert.match(user.el('app').innerHTML,/Sombrero de los siete mares/)
})
await test('Dos clientes, migración y conflicto con conexión simulada',async()=>{
 let value=null,version=''
 const settle=()=>new Promise(resolve=>setImmediate(resolve))
 const remote=async (url,options)=>{
  if(options.method==='PUT'){
   const payload=JSON.parse(options.body)
   if(payload.rev!==version)return {ok:false,status:409}
   version=String((Number(version)||0)+1);value=payload.data
  }
  return {ok:true,json:async()=>({data:structuredClone(value),rev:version})}
 }
 const local=new Map(),g=app(local)
 g.run('entry()');g.submit({topic:'Consultas avanzadas',total:90})
 g.run("save(Lua.equip(db,Growth.profile(db.sessions),'corsair'))")
 const guest=local.get('studylab.v1')
 const a=app(local,'perfil',remote);await settle()
 assert.equal(value,null)
 a.run('importGuest(true)');await settle()
 assert.equal(value.sessions[0].topic,'Consultas avanzadas')
 const b=app(new Map(),'perfil',remote);await settle()
 assert.equal(b.run('db.closet.wear.hat'),'corsair')
 a.run("save({...db,goal:7200})");await settle()
 b.run("save({...db,goal:10800})");await settle()
 assert.equal(value.goal,7200);assert.equal(b.run('syncPaused'),true)
 await b.run('recheckCloud()');b.run('pickCloud(true)')
 assert.equal(b.run('db.goal'),7200);assert.equal(local.get('studylab.v1'),guest)
})
console.log({ok,bad});process.exitCode=bad?1:0
