import os, smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
html = open('/tmp/digest.html').read()
subject = open('/tmp/subject.txt').read().strip()
msg = MIMEMultipart('alternative')
msg['Subject'] = subject
msg['From'] = os.environ['SMTP_USER']
to = ['thesupplycomp@gmail.com','ana_bee@icloud.com']
msg['To'] = ', '.join(to)
msg.attach(MIMEText(html, 'html'))
with smtplib.SMTP_SSL('smtp.gmail.com', 465) as s:
    s.login(os.environ['SMTP_USER'], os.environ['SMTP_PASS'])
    s.sendmail(os.environ['SMTP_USER'], to, msg.as_string())
print('SENT')
