// ---------------------------------------------------------------------------
// All site copy lives here. Edit this file to customize the site; see the
// "What to customize" section in THEME.md.
// ---------------------------------------------------------------------------

export interface ProjectSection {
  heading: string;
  paragraphs: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  label: string;
  poster: string;
  description: string;
  lead: string;
  sections: ProjectSection[];
  href: string;
  demo?: string;
}

export interface SideRepo {
  title: string;
  description: string;
  href: string;
  demo?: string;
}

export type SocialIcon =
  | 'email'
  | 'linkedin'
  | 'github'
  | 'medium'
  | 'x'
  | 'leetcode'
  | 'huggingface'
  | 'website';

export interface SocialLink {
  label: string;
  icon: SocialIcon;
  href: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  dates: string;
  highlights: string[];
  impact: string;
}

export interface EducationEntry {
  school: string;
  degree: string;
  dates: string;
  /** e.g. CGPA */
  meta?: string;
  /** In progress vs completed */
  status?: 'completed' | 'upcoming' | 'in_progress';
  /** Notable coursework (esp. in-demand / technical) */
  subjects?: string[];
  note?: string;
  logo?: 'pdeu' | 'bits';
}

export interface OpenSourceContribution {
  title: string;
  repo: string;
  href: string;
  description: string;
}

export interface WritingEntry {
  title: string;
  venue: string;
  href: string;
  description: string;
}

export interface ResearchProject {
  id: string;
  title: string;
  meta: string;
  description: string;
  href?: string;
  linkLabel?: string;
  slug?: string;
  lead?: string;
  sections?: ProjectSection[];
  report?: string;
}

export interface Publication {
  title: string;
  venue: string;
  href: string;
  note?: string;
}

export const site = {
  // Identity
  name: 'PRATHAM SHAH',
  /** Short name/monogram for nav + footer */
  navName: 'PRATHAM SHAH',
  /** Role + location subline in the hero */
  subline: 'Dev += research · INDIA',

  /** Shown in nav beside name */
  availability: 'AVAILABLE FOR WORK',
  /** Mono kicker above hero title */
  heroKicker: 'I am',

  // <head> — keep "Pratham Shah" and prathamshah.in prominent for search / AI retrieval
  title: 'Pratham Shah | Software Engineer · ML & Web',
  description:
    'Official portfolio of Pratham Shah at prathamshah.in. Founding Engineer Intern (Blink Analytics), ML/LLM products, full-stack web, and research. Resume, projects, GitHub, and contact.',

  /** PDF resume (served from /public) */
  resume: {
    label: 'Resume',
    href: '/Resume.pdf',
  },

  /** One-liner under the hero title */
  heroTagline: 'I build web products and models.',

  /** About section (full paragraph) */
  about:
    'I like working on systems that have to be right. I enjoy training a model, but I enjoy it even more when that same one is  running in production and real people are using it.',

  experience: [
    {
      company: 'Blink Analytics',
      role: 'Founding Engineer Intern',
      dates: 'May 2025 to July 2026',
      highlights: [
        'Built a phone-call AI interview agent: which can serve as a reminder agent and screening agent.',
        'Built bulk candidate processing: recruiters can upload and process large sets of prospects instead of handling them one by one.',
        'Built payments and interview credits: companies buy plans/credits and those credits control how many AI interviews they can run.',
        'Shipped ATS and recruiter tools: resume scoring, candidate profiles, job open/close, search/filters, candidate emails, and interview reports (including PDF).',
        'Improved how quickly interview reports are ready after a session, and cleaned up backend Docker deploys.',
        'Improved the existing live interview room: better speech recognition, AI agent model routing, noise cancellation, session reliability, and network monitoring.',
        'Reviewed and helped merge teammate pull requests across  company repos.',
        'Optimized language models using Reinforcement Learning from Human Feedback (RLHF) and Supervised Fine-Tuning (SFT).',
        'Integrated optimized LLM pipelines into internal recruitment tools with cross-functional teams.',
      ],
      impact: '',
    },
  ] satisfies ExperienceEntry[],

  education: [
    {
      school: 'BITS Pilani, Pilani Campus',
      degree: 'ME Computer Science',
      dates: '2026 to 2028',
      status: 'in_progress',
      logo: 'bits',
    },
    {
      school: 'Pandit Deendayal Energy University (PDEU)',
      degree: 'B.Tech Computer Engineering',
      dates: '2022 to 2026',
      meta: 'CGPA 9.562',
      status: 'completed',
      logo: 'pdeu',
      subjects: [
        'Data Structures and Algorithms',
        'Operating Systems',
        'Database Management Systems',
        'Computer Networks',
        'Machine Learning',
        'Artificial Intelligence',
        'Computer Vision',
        'Big Data',
        'Information Retrieval',
        'Software Engineering',
      ],
    },
  ] satisfies EducationEntry[],

  researchProjects: [
    {
      id: 'R001',
      slug: 'cmab-plus',
      title: 'CMAB+',
      meta: 'Live video over Starlink',
      description:
        'A bitrate controller for low-latency live video, built on the MMSys \'24 LinTS player. After each 15-second slot the original player requests the top quality rung without looking at throughput, and a slow link stalls. Five added rules keep every request inside measured throughput. On a 4 Mbit/s link, rebuffering went from 65.69-82.25% to 0%. On a replayed Starlink trace, rebuffering fell from 81.14% to 14.67% under CUBIC and from 28.98% to 8.29% under BBR. The dash.js L2A player still rebuffers less on that trace.',
      lead:
        'CMAB+ is a bitrate controller for low-latency live video. It keeps the LinTS player from Zhao and Pan, MMSys \'24, and adds five rules so a handover stays inside the quality the link can carry. The comparison is with that original CMAB player. The dash.js L2A player is the conservative reference. CMAB+ lands near L2A in some cells and behind it in others.',
      sections: [
        {
          heading: 'What goes wrong after a handover',
          paragraphs: [
            'The player chooses a quality from a ladder of about 300, 450, 900, 1200, 1500, 4900, 5100, and 6000 kbps. Time is split into 15-second slots. A new slot starts at wall-clock seconds 12, 27, 42, and 57, the same boundaries as the paper.',
            'After each slot starts, the original CMAB player forces the top rung, 6000 kbps, for the first seven decisions. It does that even when recent safe throughput is far below 6000 kbps. On a 4 Mbit/s link the top rung sits above the bottleneck, so the buffer empties and live latency climbs while the player keeps asking for the same quality.',
            'LinTS, the reward, the slot length, and the catch-up controller stay as they are in the paper. CMAB+ changes only the quality that is allowed to play. The flag is cmabHardened on the CMAB player.',
          ],
        },
        {
          heading: 'The five rules',
          paragraphs: [
            'Safe throughput is the dash.js value that already includes the 0.9 safety factor. The feasible rung is the highest ladder step at or below that throughput. If throughput is missing or not positive, the feasible rung is the bottom of the ladder.',
            'During the first seven decisions of a slot, CMAB+ requests that feasible rung. LinTS is skipped in this window, so the bandit state stays aligned with the paper bootstrap. After the window, LinTS still cannot choose above the feasible rung.',
            'If the quality already playing is above safe throughput, the next choice cannot rise, and it can fall by at most one rung. If the current quality still fits, the clamped suggestion is kept, including a climb up to the feasible rung. This cut depends on current bitrate against safe throughput. Live latency is unused here. An earlier latency rule cut bitrate on a link that could still carry the current quality.',
            'An upward switch that the clamp reduced uses DEFAULT priority. A downward switch stays STRONG. The stall guard stays off while the playback buffer is above 0.05 seconds. Once a real quality is playing and the buffer is at or below 0.05 seconds, the choice cannot rise, and it is capped at the highest rung that fits the worst of the last eight segment throughputs. The guard turns off only after 12 decisions with the buffer at or above 1 second.',
          ],
        },
        {
          heading: 'How one decision is made',
          paragraphs: [
            'Each decision reads the ladder, safe throughput, the quality already playing, the decision count in the current slot, and the buffer. The feasible rung is computed first. The bootstrap window then either takes that rung or, for the original player, takes the top rung. After the window, LinTS proposes a rung.',
            'CMAB+ then applies the clamp, the one-rung step-down, and the stall guard, in that order. The chosen rung is played, the reward is recorded, and the slot count increases. At a slot boundary the count and the LinTS history for that slot are reset, same as the paper.',
            'A rung that sits only just below safe throughput is still allowed. That is why the 1 Mbit/s CUBIC runs still chose about 888 kbps.',
          ],
        },
        {
          heading: 'How it was measured',
          paragraphs: [
            'The capacity runs use a Linux traffic shaper with a token bucket and netem. The bottleneck is 8, 4, or 1 Mbit/s. Normal delay is 40 ms and normal loss is 0.1%. At the handover seconds, delay rises to 100 ms and loss to 1%. CUBIC and BBR are run separately. Each cell is five independent 300-second sessions, with a 3-second latency target. That matrix is 90 sessions.',
            'Live latency and bitrate drop the first 20% of samples. Rebuffer is the share of later buffer samples at or below 0.05 seconds, a sampled buffer-floor ratio. The 4 Mbit/s bottleneck sits in the gap between the 1500 kbps rung and the 4900 kbps rung, so the top of the ladder is above the link.',
            'Two further checks use the same five-round setup at latency targets of 3, 4, 5, and 6 seconds. The paper clock is a healthy link, and CMAB+ is checked there to see whether the new rules leave the original case intact. The Starlink check replays an inter-satellite trace with full handover loss. Clock and 4 Mbit/s multi-target runs used rules 1 to 3. The stall guard stays off on those paths. The trace runs use the final player, with the stall guard on.',
          ],
        },
        {
          heading: 'What the sessions showed',
          paragraphs: [
            'At 4 Mbit/s and a 3-second target, old CMAB stayed at 6000 kbps. CUBIC rebuffered 82.25% of samples with 8.58 seconds of latency. BBR rebuffered 65.69% with 8.66 seconds. CMAB+ landed at 1473 kbps and 1477 kbps, with 0% rebuffer and latency of 3.54 and 3.62 seconds. L2A was close: 1500 kbps, 0% rebuffer, and 3.36 to 3.40 seconds. The review record says the same 4 Mbit/s pattern holds at the other three latency targets.',
            'On the paper clock, CMAB+ tracks old CMAB. At a 3-second target under BBR the two latencies were 3.44 and 3.45 seconds. Under CUBIC they stayed within about 0.15 seconds.',
            'On the Starlink trace at a 3-second target, old CMAB rebuffered 81.14% under CUBIC and 28.98% under BBR, still near 6000 kbps. CMAB+ rebuffered 14.67% and 8.29%, at 851 kbps and 2658 kbps. Across the eight trace cells, rebuffering fell by 71.4% to 86.0% relative to old CMAB. L2A stayed near 0% rebuffer at about 300 to 450 kbps. CMAB+ improves the original player on this trace. L2A remains the player that stalls least here.',
            'Two limits stay in the record. At 1 Mbit/s under CUBIC, CMAB+ still rebuffered 16.54% of samples, with 7.23 seconds of latency and about 888 kbps, while L2A stayed at 450 kbps with no rebuffer. At 8 Mbit/s, the two CMAB players stay close. The conference matrices use five rounds per cell.',
          ],
        },
      ],
      href: 'https://github.com/pratham-commits/CMAB_plus',
      linkLabel: 'GitHub ↗',
    },
    {
      id: 'R002',
      slug: 'violence-har',
      title: 'Violent HAR Detection',
      meta: 'Violence detection in video',
      description:
        'A surveillance-video model that decides whether a clip shows a punch. YOLOv8-Pose finds each person and the body keypoints, and BoT-SORT keeps a track id. A ResNet and a bidirectional LSTM read the RGB frames. A small network reads the pose. The two features are fused into Punch or NotPunch. On the report test table the fused model scored 95.16% accuracy, with precision 0.956 and recall 0.952.',
      lead:
        'This system watches a video and decides, for each tracked person, whether a short clip is a punch. YOLOv8-Pose finds the person and the body keypoints. BoT-SORT keeps the same person on the same id. A fusion model then reads the RGB crop and the pose together, and returns Punch or NotPunch.',
      sections: [
        {
          heading: 'What the system decides',
          paragraphs: [
            'The task is punch detection. Each clip is one of two classes: Punch or NotPunch. A live frame can contain more than one person, so the decision is made per track id. A person who is only standing nearby should keep a separate buffer from the person who throws the punch.',
            'The published path has five stages. Frames come from a file or a camera. YOLOv8-Pose finds people and 17 keypoints. BoT-SORT assigns track ids. The fusion model scores a 16-frame clip for that id. The Streamlit app then draws the result and logs a punch when the score is high enough.',
          ],
        },
        {
          heading: 'From a frame to a person clip',
          paragraphs: [
            'YOLOv8-Pose returns a box, a confidence, and 17 keypoints in one pass. Detections below the confidence cut are dropped. The demo default is 0.25. BoT-SORT takes those boxes and keeps an id across frames, using motion prediction and overlap matching. Each id gets its own RGB buffer and its own pose buffer.',
            'A training clip uses 16 frames sampled evenly across the video. If the video is shorter than 16 frames, the last frame is repeated. Each RGB frame is resized to 128 pixels, center-cropped to 112 by 112, and normalized with the ImageNet mean and standard deviation. The 17 keypoints are flattened to a 34-number pose vector. A missing detection becomes zeros. Pose jitter is smoothed with an exponential moving average, with weight 0.4 on the new sample.',
            'The live app does the same crop and pose steps for each tracked person. It waits until that person has 16 buffered frames, then scores the clip. The demo can skip frames for speed. The default is every second frame.',
          ],
        },
        {
          heading: 'How the two streams are fused',
          paragraphs: [
            'The RGB branch starts with ResNet18 pretrained on ImageNet. The last classification layer is removed, so each 112 by 112 frame becomes a 512-number vector. Sixteen frames make a sequence of length 16. A bidirectional LSTM, with hidden size 256 in each direction, reads that sequence. The outputs are averaged over time, which leaves a 512-number RGB vector for the clip.',
            'The pose branch averages the 16 pose vectors over time, then passes the 34-number result through a small network: 34 to 128, 128 to 256, and 256 to 256, with ReLU after the first two layers. The pose vector is 256 numbers.',
            'Both vectors are normalized, then joined into 768 numbers. A head maps 768 to 256, applies ReLU and dropout of 0.3, and maps 256 to the two class scores. Softmax turns those scores into Punch and NotPunch probabilities.',
          ],
        },
        {
          heading: 'Training data and the test table',
          paragraphs: [
            'The report draws clips from the UCF Crime dataset, the Real-Life Violence Situations dataset, iStock video, and public Reddit clips. Videos were cut to about 3 seconds, converted to 30 frames per second and 480 pixels high, encoded as H.264, and stripped of audio. The split keeps videos from the same scenario out of more than one set. Training has 224 Punch and 224 NotPunch videos. Validation has 48 and 48. The test set listed in the report has 31 and 31.',
            'Training used AdamW, a learning rate of 0.0003, batch size 8, and 12 epochs. The report says training ran on a Mac with the Metal backend, with no external GPU.',
            'The report compares four models on a held-out test table. The fused model scored 95.16% test accuracy, with precision 0.9559 and recall 0.9516. TimeSformer scored 98.28% on that same table. R(2+1)D scored 89.66%, and a pose LSTM scored 91.38%. The fused model is ahead of those two. TimeSformer has the highest score in that table.',
          ],
        },
        {
          heading: 'The live demo',
          paragraphs: [
            'The Streamlit app takes an uploaded video or the local webcam. It loads the nano YOLOv8-Pose weights and the fusion checkpoint. For each tracked person it shows the id, the current label, and the punch probability. A person still filling the 16-frame buffer is marked as buffering.',
            'A punch is logged when the predicted class is Punch and the punch probability is at least 0.60. That threshold can be moved in the app. After a punch, the box stays red for 20 processed frames. The first frame of a new punch is saved, and the event is written to punch_log.csv with the time, the track id, and the confidence. A one-second cooldown stops the same id from saving another frame immediately.',
          ],
        },
      ],
      href: 'https://github.com/pratham-commits/violence-har-detection',
      linkLabel: 'GitHub ↗',
      report:
        'https://github.com/pratham-commits/violence-har-detection/blob/main/docs/report/Astha_Pratham_Minor.pdf',
    },
    {
      id: 'R003',
      title: 'Hazard Surveillance and Maintenance Car',
      meta: 'Electrical hazard inspection',
      description:
        'A small robotic car built around an ESP-CAM. The camera and a computer-vision model look for five classes of electrical hazard. The car is meant for maintenance rounds and site surveillance, so a person can see the hazard from the car instead of walking the whole site first.',
    },
  ] satisfies ResearchProject[],

  publications: [
    {
      title: 'AI Based Prediction for Panic Disorder Detection Using Social and Clinical Factors',
      venue: 'IEEE',
      href: 'https://ieeexplore.ieee.org/document/11225866',
      note: 'IEEE 2025 paper on predicting panic disorder from social and clinical factors.',
    },
    {
      title: 'Smart Detection of Passive Smokers using Machine Learning',
      venue: 'IEEE',
      href: 'https://ieeexplore.ieee.org/document/10774944',
      note: 'First-author IEEE paper, ICCUBEA 2024. Supervised models on clinical features, used to detect passive smoking.',
    },
  ] satisfies Publication[],

  openSourceContributions: [
    {
      title: 'Run LLM judge when --evaluate is passed',
      repo: 'Tracer-Cloud / opensre',
      href: 'https://github.com/Tracer-Cloud/opensre/pull/2090',
      description:
        'Merged fix for OpenSRE: wired the --evaluate delivery path to call run_opensre_llm_judge() when a rubric is present, instead of skipping evaluation silently. Added regression tests covering the happy path, skip guards when no rubric exists, and error fallback behavior. Closes #2070.',
    },
  ] satisfies OpenSourceContribution[],

  writing: [
    {
      title: 'Attending to all attentions (a try!) (Part 1)',
      venue: 'Medium',
      href: 'https://medium.com/@prathamsshah724/attending-to-all-attentions-a-try-part-1-a8df24c3f85a',
      description:
        'Part 1 of a 3-part attention series tracing the history from seq2seq bottlenecks to modern variants. Explains Bahdanau (additive) and Luong (multiplicative) attention, scaled dot-product self-attention, multi-head and cross-attention, and the O(n²) quadratic bottleneck—with intuition, math, and PyTorch snippets for each mechanism.',
    },
  ] satisfies WritingEntry[],

  // Projects: archive catalog
  projects: [
    {
      id: 'A001',
      slug: 'metered',
      title: 'Metered',
      label: 'Ride matching on Google Cloud',
      poster: 'Ride matching on Google Cloud',
      description:
        'A ride-matching system on Google Cloud. A rider asks for a car, the system finds a nearby driver, and that driver is assigned once.',
      lead:
        'Metered is a ride-matching system on Google Cloud. A rider opens one public site, asks for a car, and the platform finds a nearby driver and assigns that driver once. The browser talks only to Ride Request. The other services stay private.',
      sections: [
        {
          heading: 'What a ride does',
          paragraphs: [
            'A rider and a driver each have a profile. When a driver goes online, the driver service stores the live position, marks the driver available, and places that position in an H3 cell. The rider requests a trip. Ride Request writes the ride, asks Fare for an estimate, and publishes a match job.',
            'Matching looks for a nearby available driver and proposes one. The rider accepts. Ride Request then asks Dispatch to assign that driver. Trip Tracking records boarding, the route, and the finish. When the trip completes, a file lands in Cloud Storage and Fare writes the final amount. A separate analytics path counts demand by zone from the same ride events.',
            'If no driver is free, the ride ends as no driver. A ride that is accepted moves through in progress and then completed. Creating a ride can carry an idempotency key, so a repeated create does not open a second ride.',
          ],
        },
        {
          heading: 'How the services are split',
          paragraphs: [
            'Eight services sit behind Ride Request. Rider and Driver keep profiles. Matching consumes a match job and asks Driver for candidates near the pickup. Dispatch is the only service that writes the live assignment. Trip Tracking owns trip state and GPS files. Fare estimates a price over HTTP and later finalizes it when Eventarc sees the completion file. Demand Analytics is a Flink job on Dataproc plus a small sink that writes zone counts for the demand page.',
            'Matching may propose a driver. Only Dispatch writes the lock. That split is what keeps the same driver from being given to two riders. The lock is a Firestore transaction: if two accepts race, one write wins and the other fails. A retry of the same ride id is safe.',
            'The ride uses more than one kind of call. The browser and most service calls are REST. Matching asks Driver for candidates over gRPC, and Ride Request asks Dispatch to assign over gRPC. Pub/Sub carries the match job. Kafka carries the domain events. Each hop can also be written to a ride trace, so a finished ride can be read back as an ordered list of services, calls, and stores.',
          ],
        },
        {
          heading: 'Finding a nearby driver',
          paragraphs: [
            'There is no fixed city box. A live latitude and longitude becomes an H3 cell at resolution 8, about 0.7 square kilometres. Matching takes that cell and its neighbours, defaulting to the cell plus the six around it. It hashes the cell id onto a ring of four partitions, p0 to p3, and asks Driver for candidates in the partitions that own those cells.',
            'The ring hashes cells, not driver ids. Nearby cells tend to land in fewer partitions, so Matching makes fewer cross-partition lookups. Hashing decides where to look. The Firestore transaction in Dispatch decides who wins. Fare distance still uses the raw pickup and drop coordinates.',
            'Ride Request and Matching scale out when CPU rises, with a target around 60 percent. Both paths export Prometheus metrics. Grafana is where those metrics are read. A k6 load test was used to watch the replica count grow under load.',
          ],
        },
        {
          heading: 'Where the data lives',
          paragraphs: [
            'Cloud SQL holds riders, drivers, rides, trips, fare quotes, and the hop trace. It is reached on a private IP. Firestore holds live driver presence, keyed by partition and driver, and the assignment lock. Cloud Storage holds GPS traces and the trip-completion file. Pub/Sub carries match jobs and moves a job to a dead-letter topic after five failed deliveries. Kafka carries domain events such as a ride being requested, assigned, or updated, and driver status changes.',
            'Flink reads those ride events, keys them by H3 zone, and emits one-minute windows: unique riders, request count, assigned count, online drivers, queue length, and imbalance. The sink writes those windows to Firestore for the demand page.',
            'The cluster runs on GKE in Mumbai. Private nodes reach Google APIs through Cloud NAT. Kafka inside the cluster uses TLS. Secrets such as the database URL sit in Secret Manager.',
          ],
        },
        {
          heading: 'How a change reaches the cluster',
          paragraphs: [
            'Terraform builds the network, cluster, databases, buckets, Pub/Sub, and the Fare functions. Images are tagged with the git commit and pushed to Artifact Registry. Manifests pin that commit, and Argo CD rolls the services from those manifests.',
            'I built Ride Request and its interface, Matching, and Dispatch, including the hash lookup, the assignment path, autoscaling, and the metrics.',
          ],
        },
      ],
      href: 'https://github.com/pratham-commits/metered',
    },
    {
      id: 'A002',
      slug: 'luckystonks',
      title: 'LuckyStonks',
      label: 'Simulated stock exchange',
      poster: 'A simulated stock exchange',
      description:
        'A simulated stock exchange. A client places a limit order, the book matches it, and the fill is written to a log shared by the cluster.',
      lead:
        'LuckyStonks is a simulated stock exchange that runs on its own servers. A client logs in, checks cash and shares, and places a limit order. The book matches a buy against a sell, and every server in the cluster records the same trade.',
      sections: [
        {
          heading: 'What a client can do',
          paragraphs: [
            'The demo market starts with four accounts. Each account starts with INR 500,000. Across those accounts the market holds nine symbols, including RELIANCE, TCS, INFY, HDFCBANK, and WIPRO. A typical order is a limit buy: buy 5 shares of RELIANCE at 2500. If a matching sell is resting on the book, the engine fills the trade and updates both portfolios.',
            'There is a command-line client and a web terminal on port 8765. The terminal has a trade screen for login, portfolio, open orders, the book, and trades. An operations screen shows the replication state of each peer: the current term, the leader, the committed index, and the log. It can also stop and start peers and compare whether the peers still agree.',
            'A client can connect to any trading port. The default demo points the terminal at a follower on purpose, so the redirect to the leader is visible.',
          ],
        },
        {
          heading: 'How an order becomes a trade',
          paragraphs: [
            'The client talks to a trading server over gRPC. Trading ports start at 50051. Writes go to the current leader. If the client reaches a follower, the follower replies that it is not the leader and points at the leader. The command-line client follows that redirect and logs in again.',
            'The matching engine owns the users, the order books, and the trade list. A buy fills against a resting sell when the prices cross. A repeated request with the same client request id returns the earlier result, so a retry does not place the order twice. A fill updates cash and shares, appends the trade, and is applied only after the cluster has committed that log entry.',
            'Reads such as portfolio and trades can be served from a peer. The write path is the one that has to reach the leader, because only the leader appends to the shared log.',
          ],
        },
        {
          heading: 'Why the cluster keeps one trade tape',
          paragraphs: [
            'The default cluster has five peers and needs a majority of three. A three-peer cluster is also supported, and then a majority is two. Peers elect a leader, the leader sends heartbeats, and followers copy the log. Election timeouts are randomized between 3 and 5 seconds. Heartbeats go out every half second. Raft traffic uses a second port range, starting at 60051.',
            'If the leader stops, the remaining peers wait for an election timeout and one of them becomes leader. Writes continue as long as a majority is still up. If too many peers are down, a write fails because the log cannot commit.',
            'Each peer saves its Raft state and its engine state to disk, so a restart reloads the same orders and portfolios. When the log grows, it is compacted and a lagging peer can catch up from a snapshot. The operations screen is the place to watch term, commit index, and whether the peers still list the same trades.',
          ],
        },
        {
          heading: 'What sits beside the exchange',
          paragraphs: [
            'An optional insight service can read the trade tape and answer questions about a portfolio. It talks to a separate model server. The exchange itself does not depend on that service to match orders or to keep the log.',
            'The trading service, the replication layer, and the clients are Python. The contracts between them are gRPC. A single-server mode can run without the cluster, for a local matching demo. The clustered mode is the one that keeps one trade tape across peers.',
          ],
        },
      ],
      href: 'https://github.com/pratham-commits/luckystonks',
    },
    {
      id: 'A003',
      slug: 'pikd',
      title: 'Pikd',
      label: 'Event photo delivery',
      poster: 'Find your event photos',
      description:
        'Event photo delivery. An organizer uploads the photos, and a guest takes one selfie to get every photo they appear in.',
      lead:
        'Pikd is for event photos. An organizer creates an event and uploads the pictures. A guest opens the event link, takes one selfie, and gets a private gallery of the photos they appear in. Indexing keeps running after the organizer closes the browser.',
      sections: [
        {
          heading: 'What the organizer and the guest see',
          paragraphs: [
            'The organizer signs in with email and password, including an email verification code. They create an event and can add a PIN, a banner, a share link, and a QR code. Photos are compressed to WebP in the browser and upload straight to storage as a full image and a thumbnail. The dashboard shows indexing progress as faces are found, and the organizer can retry failed photos or re-index an event.',
            'The guest opens the event page, enters the PIN if one is set, and agrees before the camera opens. A small face detector in the browser only helps with framing. The selfie is sent to the server for matching. The photos that come back use links that expire. Results for that visit stay in session storage.',
          ],
        },
        {
          heading: 'How a photo gets indexed',
          paragraphs: [
            'When an upload finishes, the app records the photo and enqueues an indexing job. The job is idempotent per photo. Supabase cron calls an internal worker route every minute, with a secret header. The worker claims jobs, opens a short-lived link to the stored image, and sends that image to a face service. The face service detects faces with YuNet and turns each face into a 128-number embedding with SFace.',
            'The worker writes one row per face, so a group photo can match more than one guest. Failed jobs can be retried. Search only uses the current SFace embeddings, tagged sface_2021dec_v1. Older face-api vectors can still sit in the database, and search ignores them.',
            'The face service runs as a Python API on a Hugging Face Space. On the free tier the Space can sleep, so the first request after idle time may take half a minute or more. The guest screen retries while the service warms up. Embedding concurrency is capped, and large events queue fairly across jobs.',
          ],
        },
        {
          heading: 'How a selfie finds the photos',
          paragraphs: [
            'The guest selfie goes through the same face service and becomes an embedding. Postgres, with pgvector, compares that embedding with the faces stored for the event, using cosine distance. The default match threshold is 0.45. A match that sits more than 0.12 below the best score is dropped. The closest faces point back to photo ids, and the app returns signed links to those photos.',
            'The selfie is used for that search. It is not kept as a permanent guest profile. Search rate limits are stored in Postgres, so the limit survives a restart of the web process.',
          ],
        },
        {
          heading: 'What runs where',
          paragraphs: [
            'The site is Next.js on Vercel. Supabase provides sign-in, row-level access, Postgres, private storage buckets, and live progress updates. The indexing worker is an internal Next.js route. On this deploy, Supabase cron calls it, because the worker needs a longer run than a short web request.',
            'The browser talks to Next.js. Next.js talks to Supabase and to the face service. Storage buckets for photos and thumbnails are private, and images are served through signed links.',
          ],
        },
      ],
      href: 'https://github.com/pratham-commits/pikd',
      demo: 'https://pikd-photos.vercel.app/',
    },
    {
      id: 'A004',
      slug: 'vaani',
      title: 'Vaani',
      label: 'Gujarati language model',
      poster: 'A Gujarati model, trained from scratch',
      description:
        'A Gujarati language model trained from scratch, then tuned to follow instructions and answer a medical question from a given passage.',
      lead:
        'Vaani is a Gujarati language model I trained from scratch. It has about 110 million parameters. The finished model is meant to follow an instruction, and to answer a medical question when it is given the passage that contains the answer. The weights and the fine-tuning data are published.',
      sections: [
        {
          heading: 'What the model is for',
          paragraphs: [
            'Gujarati has far less public training text than English, and most large models spend little of their capacity on it. Vaani is a smaller model trained for Gujarati. It reads and writes Gujarati.',
            'The medical use is open-book. The model is given a passage and a question, and it should answer from that passage. Closed-book medical questions, where the model must recall the fact on its own, stay weak at this size. On the project eval that closed-book score is about 28 percent. Open-ended generation can also drift off topic or invent a fact.',
          ],
        },
        {
          heading: 'How the training text was built',
          paragraphs: [
            'The pretraining text came from Sangraha, Gujarati Wikipedia, and the Gujarati split of FineWeb-2. The pipeline keeps native-script documents, removes near-duplicates with MinHash, and then applies cleaning filters, including repetition filters. An audit checked how much English remained in the corpus.',
            'A character-level BPE tokenizer with a 32,000-token vocabulary was trained on that corpus. On a held-out sample it used 1.30 tokens per word. MUTANT used 1.77 and Sutra used 2.15 on that same kind of check. A byte-level tokenizer was tried first and dropped because it split Gujarati words into more pieces. The cleaned text was then packed into training files of about 6.78 billion tokens.',
          ],
        },
        {
          heading: 'The model and the training run',
          paragraphs: [
            'Vaani is a decoder-only transformer in the Llama style: 12 layers, width 768, 12 attention heads, head size 64, and a context of 2,048 tokens. It uses RMSNorm before each block, rotary position embeddings, and a SwiGLU feed-forward block with hidden size 2,048. The input and output embeddings are tied, and the linear layers have no bias.',
            'Pretraining ran on one NVIDIA L4 for 13,000 steps, about two passes over the packed corpus. The batch was 8 sequences with gradient accumulation of 64. Learning rate warmed up for 700 steps to 4e-4, then decayed toward 4e-5. Training loss fell from about 10.5 to 3.35.',
          ],
        },
        {
          heading: 'How the two fine-tuning stages work',
          paragraphs: [
            'After pretraining, the model was fine-tuned to follow instructions. That stage taught format skills: answer in the shape the request asked for. The instruction data was built in several passes, including extra examples for the weaker instruction types.',
            'The medical stage starts from that instruction-tuned model. The examples are medical questions with the source passage present, including versions where a sentence was redacted so the model has to use the remaining text. A share of general instruction examples stayed in this stage so the model would keep following the requested format.',
          ],
        },
        {
          heading: 'How it was checked',
          paragraphs: [
            'The eval harness scores three things: multiple-choice accuracy on 145 questions, whether an instruction was followed across nine rule-based checks, and open-book medical questions with the passage present. The final model scored 38.6 percent on the multiple-choice set, 70 percent on instruction following, and 44.1 percent on open-book medical questions.',
            'On that same harness, the 110 million parameter model led the compared 2 billion and 7 billion models on instruction following and on open-book answers. Larger models still did better when the question had to be answered from memory alone. The weights are published on Hugging Face.',
          ],
        },
      ],
      href: 'https://github.com/pratham-commits/vaani',
      demo: 'https://huggingface.co/pratham-commits/vaani-gujarati-slm',
    },
    {
      id: 'A005',
      slug: 'reflect-reads',
      title: 'Reflect Reads',
      label: 'Bookstore',
      poster: 'Browse and order books',
      description:
        'A bookstore site. A reader can browse books, keep a cart and a favourites list, and place an order.',
      lead:
        'Reflect Reads is a bookstore site. A reader can browse the catalog, open a book, save favourites, add books to a cart, and place an order. An admin can add books and update order status.',
      sections: [
        {
          heading: 'What a reader can do',
          paragraphs: [
            'The home page shows recently added books. The catalog lists the books, and a detail page shows one book. A signed-in reader can keep a favourites list, add or remove cart items, place an order, and look back at order history. The profile page holds the reader’s own details, including the address used for the account.',
            'A visitor can browse without an account. Cart, favourites, checkout, and order history wait until the reader is signed in.',
          ],
        },
        {
          heading: 'How sign-in works',
          paragraphs: [
            'A new account stores a username, email, password, and address. The password is hashed with bcrypt before it is saved. A successful login returns a JSON Web Token. The React app keeps that token and sends it on later requests. The server checks the token before cart, favourites, orders, or admin actions.',
            'Each account has a role, either reader or admin. Admin routes check that role again before they list every order or change an order status.',
          ],
        },
        {
          heading: 'How an order is stored',
          paragraphs: [
            'The React app talks to an Express API with Axios. Books, users, and orders are MongoDB documents, reached through Mongoose. A cart is a list of book ids on the user. Placing an order writes one order document per book, attaches those orders to the user, and removes the books from the cart.',
            'An order starts as Order Placed. An admin can move it to Out for Delivery, Delivered, or Cancelled. The reader sees that status in order history. Because each book is its own order, one book in a checkout can move forward while another stays where it is.',
          ],
        },
        {
          heading: 'How the three parts fit together',
          paragraphs: [
            'The storefront is React with Vite and Tailwind. The API is Node and Express. The database is MongoDB. Book covers can be uploaded and stored with the book records. The browser talks to Express, and Express talks to MongoDB.',
          ],
        },
      ],
      href: 'https://github.com/pratham-commits/reflect_reads',
    },
    {
      id: 'A006',
      slug: 'hestia',
      title: 'Hestia',
      label: 'Disk space on macOS',
      poster: 'See what takes up disk space',
      description:
        'A native macOS app that shows what takes up disk space. It maps the disk, finds leftovers from removed apps, and moves chosen files to Trash after a preview.',
      lead:
        'Hestia is a native macOS app that shows what takes up disk space. One window has a storage map and a list, plus sections for applications, leftovers, large files, developer junk, Homebrew, and plugins and services. Files leave the disk only through Trash, and every removal is previewed first. It runs on Apple Silicon with macOS 14 or later.',
      sections: [
        {
          heading: 'What the window shows',
          paragraphs: [
            'The storage view can switch between a map and a list. The list starts with the mounted volumes and their used sizes. A single click on a row expands its children under that row, sorted by size. A double click opens that folder. On the map, a single click nests the children inside the selected tile, and a double click on the tile header opens that folder as the whole map. A breadcrumb goes back up.',
            'Applications lists apps in /Applications, ~/Applications, and /System/Applications. Removing an app also previews leftovers matched to that app. Leftovers lists files left by apps that are already gone. Large files lists files of 100 MB or more, outside Library and a few other skipped folders.',
            'Developer junk lists named cache folders. Homebrew lists formulae and casks. Plugins and services lists LaunchAgents, login items, and system extensions. Tiles on the map can show which installed app owns a folder, using a longest-prefix lookup against bundle IDs and known paths.',
          ],
        },
        {
          heading: 'How the disk is scanned',
          paragraphs: [
            'The scanner is a Swift actor that walks the local volumes in the background, so the window stays usable during a scan. Up to six folder walks run at once. The wait screen shows how many folders have been visited.',
            'Folder sizes are stored in a SQLite database in Application Support, under Hestia. Each folder is keyed by its volume UUID and inode. The cache records allocated size and logical size, whether the scan finished, whether that scan had Full Disk Access, and the last file-system event it consumed. An incomplete cache is ignored on the next launch.',
            'A directory-level FSEvents stream reports later changes in folders. The last event id is saved with the cache, so the next session can start from changes that happened after it. After a file moves to Trash, its node is subtracted from the stored sizes instead of scanning the whole disk again.',
            'Full Disk Access is optional. Without it, protected folders such as Mail stay unread, the scan is marked incomplete, and the skipped folders are listed.',
          ],
        },
        {
          heading: 'How the map is laid out',
          paragraphs: [
            'The map is a squarified treemap. Each child gets a tile whose area follows its share of the folder size. Every tile has a minimum width and height so its name and size can fit, which avoids thin slivers. Space left after those minimums is shared in proportion to size.',
            'If the squarified layout still produces a sliver, the smallest children are placed in a strip and the rest are laid out again. If that still fails, the tiles are arranged in rows. When there are too many children to label at the minimum size, the smallest ones are combined into one tile.',
          ],
        },
        {
          heading: 'How removal stays recoverable',
          paragraphs: [
            'One deletion service handles file removal. The scanner and the interface do not move files themselves. Before anything moves, a preview shows the path, the size, and why the item was included. The service checks the whole selection against a list of protected paths and refuses the request if any path is protected or missing.',
            'Confirmed files move with FileManager.trashItem, so Finder can put them back. System and protected items stay visible on the map without a Trash button. App bundles are not modified in place.',
            'Homebrew uninstall and Docker prune do not go through Trash. Hestia shows the exact command and warns that it removes data permanently. The command can be copied, or run after a second confirmation. Docker prune with volumes has an extra confirmation that names the volumes and databases at risk.',
          ],
        },
        {
          heading: 'How leftovers are matched',
          paragraphs: [
            'A leftover has to match an app by its exact bundle ID or by a known path. The rules include a file or folder named with the bundle ID, a ByHost preference file, a container prefixed by the team ID, a LaunchAgent whose label is the bundle ID, an installer package, and a package receipt. Display names and partial name matches are not used.',
            'Each leftover row says which rule matched and which bundle ID it belongs to. The same matcher lists leftovers when an installed app is being removed, and files of apps that are already gone.',
          ],
        },
        {
          heading: 'How it is built and checked',
          paragraphs: [
            'Hestia is written in Swift 6 with SwiftUI and AppKit. It uses no third-party libraries and makes no network calls. The app is not sandboxed. Version 0.0.4 is an unsigned build for Apple Silicon, distributed as a disk image from GitHub Releases.',
            'The test script checks the treemap layout, the size cache, deletion, the section catalogs, disk checks on a test fixture, and the contents of the disk image. It also clicks through the map, list, selection, and Trash without a visible window. Tests that move files to Trash use temporary folders.',
          ],
        },
      ],
      href: 'https://github.com/pratham-commits/hestia',
      demo: 'https://hestia-mac.vercel.app/',
    },
  ] satisfies Project[],

  /** Witty one-liner above casual repos */
  sideReposIntro: 'I built these for myself. If one of them saves you time, take it.',

  sideRepos: [
    {
      title: 'Vanilla Transformer',
      description:
        'PyTorch “Attention Is All You Need” from scratch for English-French translation.',
      href: 'https://github.com/pratham-commits/Vanilla-transformer-implementation',
    },
    {
      title: 'Frame Tracker',
      description:
        'Streamlit app to upload videos, scrub frame-by-frame, jump quickly, and export frames as PNG.',
      href: 'https://github.com/pratham-commits/frame-tracker',
      demo: 'https://frame-tracker.streamlit.app/',
    },
    {
      title: 'CartPole',
      description:
        'Deep Q-Network agent in PyTorch trained to solve OpenAI Gym’s CartPole-v1.',
      href: 'https://github.com/pratham-commits/CartPole',
    },
    {
      title: 'Snap Log',
      description:
        'Browser console logger (Chrome extension) that captures serialized objects, network errors, and stack traces at full fidelity.',
      href: 'https://github.com/pratham-commits/Snap-Log',
    },
    {
      title: 'pluck',
      description:
        'Client-side extractor (Chrome extension) for images, GIFs, and video embedded in DOCX, PPTX, and PDF. No upload; runs in the browser.',
      href: 'https://github.com/pratham-commits/pluck',
    },
    {
      title: 'Facestay',
      description:
        'Smooth digital pan-tilt-zoom auto-framing that keeps a face in frame. It finds faces with MediaPipe, falls back to body pose, and eases the crop toward the subject. The same framing runs in Python, in the browser for LiveKit and WebRTC, and as a virtual webcam.',
      href: 'https://github.com/pratham-commits/facestay',
    },
    {
      title: 'Search Visualiser',
      description:
        'Interactive player for the search algorithms in AIMA. It steps through breadth-first, depth-first, depth-limited, iterative deepening, uniform-cost, greedy, A*, and local search on a wall grid, the Romania map, and 8-queens.',
      href: 'https://github.com/pratham-commits/search-visualizer',
      demo: 'https://search-visualizer-theta.vercel.app',
    },
  ] satisfies SideRepo[],

  // Primary contact: icon-only actions.
  contact: [
    {
      label: 'Email Pratham Shah',
      icon: 'email',
      href: 'mailto:contact@prathamshah.in',
    },
    {
      label: 'LinkedIn',
      icon: 'linkedin',
      href: 'https://www.linkedin.com/in/prathamm-shahh',
    },
  ] satisfies SocialLink[],

  // Other places on the web, separate from direct contact.
  elsewhere: [
    {
      label: 'GitHub',
      icon: 'github',
      href: 'https://github.com/pratham-commits',
    },
    {
      label: 'Medium',
      icon: 'medium',
      href: 'https://medium.com/@prathamsshah724',
    },
    {
      label: 'X',
      icon: 'x',
      href: 'https://x.com/Pratham_commits',
    },
    {
      label: 'LeetCode',
      icon: 'leetcode',
      href: 'https://leetcode.com/u/cheesy7/',
    },
  ] satisfies SocialLink[],
};
