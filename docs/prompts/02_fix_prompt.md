# Bolt.new exchange 3: fixes after my review (sent verbatim)

Fix the following issues. Do not change the file structure, design or navigation. Apply every change in all three languages (kk, ru, en) consistently.

1. In /index.html remove the og:image, twitter:image and twitter:card meta tags (no external URLs).
2. Delete package-lock.json; the project has no npm dependencies.
3. Content corrections (remove unsupported claims, add nothing new):
   - interests: hiking text must be only "I like hiking." (no mention of mountains or Almaty); active lifestyle text must be only "An active lifestyle is important to me."
   - projects: remove the sentence about practicing what I learn in courses; GitHub profile card text becomes just "My GitHub profile." with the link.
4. Kazakh fixes: replace "нәрлерім" with "жұмыстарым"; use "хабарландыру сайты" instead of "хабарландырулар сайты"; remove the awkward sentence "Университетте оқитындарымды тәжірибеде қолдану үшін жасалған"; in education show "Курс: 3".
5. Photos are portrait 3:4. Change .photo-frame to aspect-ratio 3/4, max-width 28rem, centered; img object-position center top; width="900" height="1200" on all three images.
