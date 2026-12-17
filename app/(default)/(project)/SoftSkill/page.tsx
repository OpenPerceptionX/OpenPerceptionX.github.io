import Image from "next/image";
import { ArrowDown, ArrowUpRight, CodeXml, Database, Play } from "lucide-react";
import type { ReactNode } from "react";
import { ForceResponse } from "./chart/force-response";
import { GraspingProgress } from "./chart/grasping-progress";
import { PrimitiveComparison } from "./chart/primitive-comparison";
import { environments, primitives, tasks } from "./experiments";
import { Sequence } from "./gallery";
import { HardwarePanel } from "./hardware";
import { Architecture } from "./architecture";
import { Demonstration } from "./demonstration";
import { LeafBookmarks } from "./leaf-bookmarks";
import { Hero, Teaser } from "./hero";
import { SectionNavigation } from "./section-navigation";
import { SurfaceCarousel } from "./surface-carousel";
import { TaskLink, TaskSelection, TaskTabs } from "./task-selection";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "./ui/tabs";

const asset = (name: string) => `/SoftSkill/${name}.webp`;

const demoBase = "https://ik.imagekit.io/ou1nk9ekk";
const transferBase = "https://ik.imagekit.io/21nxc8f7p";

function Heading({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <header className={children ? "ss-intro ss-intro-split" : "ss-intro"}>
      <h2>
        <a href={`#${id}`}>{title}</a>
      </h2>
      {children && <p>{children}</p>}
    </header>
  );
}

function Diagram({
  name,
  alt,
  width,
  height,
}: {
  name: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <a
      href={asset(name)}
      target="_blank"
      rel="noreferrer"
      className="ss-diagram"
      aria-label={`Enlarge figure in a new tab. ${alt}`}
    >
      <Image unoptimized src={asset(name)} alt={alt} width={width} height={height} />
      <ArrowUpRight aria-hidden="true" size={28} />
    </a>
  );
}

function SuccessBar({ label, wins, highlight }: { label: string; wins: number; highlight?: boolean }) {
  const percent = Number(((wins / 30) * 100).toFixed(1));
  return (
    <div className="ss-success" data-highlight={highlight}>
      <span>{label}</span>
      <span>
        {wins}/30 <strong>{percent}%</strong>
      </span>
      <div aria-hidden="true">
        <div style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

function TaskResults() {
  return (
    <section id="policy-rollouts">
      <Heading id="policy-rollouts" title="Real-world experiments">
        We compared SoftSkill with π₀.₅ trained by supervised fine-tuning (SFT). We ran 30 trials per
        policy for each task. SoftSkill achieved higher success rates on all three tasks.
      </Heading>
      <TaskTabs>
        <TabsList aria-label="Choose a manipulation task" className="ss-task-switch">
          {tasks.map(({ id, label }) => (
            <TabsTrigger key={id} value={id}>
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsPanels>
          {tasks.map((task) => (
            <TabsContent key={task.id} value={task.id}>
              <Demonstration
                src={task.id === "rinsing" ? "/SoftSkill/rinsing.mp4" : `${demoBase}/${task.clip}.mp4`}
                fallbackSrc={task.id === "rinsing" ? `${demoBase}/${task.clip}.mp4` : undefined}
                poster={asset(`demo-${task.id}`)}
                label={task.title}
              />
              <div className="ss-columns ss-task-summary">
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                </div>
                <div className="ss-results">
                  <h4>
                    Task success <span>30 trials per policy</span>
                  </h4>
                  <SuccessBar label="π₀.₅ (SFT)" wins={task.before} />
                  <SuccessBar label="SoftSkill" wins={task.after} highlight />
                </div>
              </div>
            </TabsContent>
          ))}
        </TabsPanels>
      </TaskTabs>
      <GraspingProgress />
    </section>
  );
}

const hardware = [
  { id: "structure", label: "Fingers" },
  { id: "pneumatics", label: "Pneumatics" },
  { id: "platform", label: "Cameras" },
] as const;

function SoftHand() {
  return (
    <section id="soft-hand">
      <Heading id="soft-hand" title="A compliant robotic hand">
        Nine independently controlled pneumatic chambers bend the five fingers. Two servomotors at the
        base of the thumb rotate it about perpendicular axes. In a load test, the hand lifted a
        5.5&nbsp;kg object with an enveloping grasp.
      </Heading>
      <Tabs defaultValue="structure">
        <TabsList aria-label="Explore the hand">
          {hardware.map(({ id, label }) => (
            <TabsTrigger key={id} value={id}>
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsPanels>
          {hardware.map(({ id }) => (
            <TabsContent key={id} value={id}>
              <HardwarePanel id={id} />
            </TabsContent>
          ))}
        </TabsPanels>
      </Tabs>

      <div className="ss-columns ss-tests">
        <div>
          <h3>Fingertip workspace</h3>
          <p>
            We used optical motion capture to record 851,315 fingertip positions. The grey region shows
            the additional reach of the four fingers when an external force bends them.
          </p>
          <Diagram
            name="workspace"
            width={1120}
            height={1049}
            alt="Fingertip positions in millimetres. Blue marks active finger motion, red the thumb, and grey additional passive reach."
          />
        </div>
        <div>
          <h3>Force versus pressure</h3>
          <p>
            At 300 kPa, the dual-chamber finger exerted a mean force of 9.24 N. At the same pressure,
            the thumb exerted 4.80 N against a gauge that held its tip in place.
          </p>
          <ForceResponse />
        </div>
      </div>
    </section>
  );
}

function MotionPrimitives() {
  return (
    <section id="primitives">
      <Heading id="primitives" title="Reusable motion primitives">
        A single command coordinates all 11 actuators in the hand. Each command sets the timing of nine
        pneumatic channels and the angles of two thumb motors. The resulting movement, called a motion
        primitive, can be reused across objects of different shapes.
      </Heading>
      <Tabs defaultValue={primitives[0].name}>
        <TabsList aria-label="Select a grasp">
          {primitives.map(({ name }) => (
            <TabsTrigger key={name} value={name}>
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsPanels>
          {primitives.map(({ name, examples }) => (
            <TabsContent key={name} value={name}>
              <Sequence frames={examples} grasp={name} />
            </TabsContent>
          ))}
        </TabsPanels>
      </Tabs>

      <div className="ss-columns ss-demonstrations">
        <Image
          unoptimized
          src={asset("controller")}
          width={880}
          height={880}
          alt="A demonstrator uses a handheld VR controller to guide the soft fingers across a leaf bookmark."
        />
        <div>
          <h3>Learning from fewer demonstrations</h3>
          <p>
            Operators used a handheld VR controller to select motion primitives or a calibrated glove
            to control individual joints. Across the three tasks, primitive-based control reduced the
            time per demonstration by 77.2% on average, including setup and calibration.
          </p>
          <p>
            When asked to grasp the rightmost object on a table, the robot reached 43.3% success with
            100 demonstrations using motion primitives. Joint-by-joint control required 360
            demonstrations to match that result. With 100 demonstrations, motion primitives also
            improved page turning from 63.3% to 80%.
          </p>
          <PrimitiveComparison />
        </div>
      </div>
    </section>
  );
}

function Methodology() {
  return (
    <section id="methodology">
      <Heading id="methodology" title="Stage-specific learning">
        The robot follows the VLA policy between critical stages. During each stage, a dedicated
        reinforcement learning (RL) policy refines the motion, for example when lifting a book cover or
        separating a single page.
      </Heading>
      <div className="ss-columns ss-method">
        <Architecture />
        <ol>
          <li>
            <h3>Predict reference actions</h3>
            <p>
              We fine-tune π₀.₅ on demonstrations of each task. The policy uses both camera views, the
              task instruction and the robot state to predict how to move the arm and which motion
              primitives to execute.
            </p>
          </li>
          <li>
            <h3>Detect the next stage</h3>
            <p>
              An encoder compresses the VLA’s internal features into an RL token. A stage predictor
              tracks recent tokens and robot states. The robot advances only when consecutive
              predictions agree on the next stage.
            </p>
          </li>
          <li>
            <h3>Learn from each stage</h3>
            <p>
              Each stage has its own policy and critics. A successful cover opening provides a training
              example even if the robot later fails to turn the page. The VLA, RL-token encoder and
              stage predictor remain frozen during online learning.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function SurfaceScore({ wins }: { wins: number }) {
  return (
    <div className="ss-surface-score">
      <span aria-hidden="true">
        <span style={{ width: `${(wins / 30) * 100}%` }} />
      </span>
      {wins}/30
    </div>
  );
}

function Transfer() {
  const total = (field: "before" | "after" | "corrections") =>
    environments.reduce((sum, surface) => sum + surface[field], 0);
  const trials = environments.length * 30;
  return (
    <section id="generalization-and-robustness">
      <Heading id="generalization-and-robustness" title="Generalization and robustness">
        For each new surface, we started with the same policy trained on 100 demonstrations. With 15 to
        20 operator corrections per surface, grasping success across all six surfaces rose from{" "}
        <strong>77/180 (42.8%)</strong> to <strong>180/180 (100%)</strong>.
      </Heading>
      <SurfaceCarousel />
      <details className="ss-details ss-comparison">
        <summary>Compare all six surfaces</summary>
        <table className="ss-table ss-environments">
          <caption>Grasping success before and after online adaptation</caption>
          <thead>
            <tr>
              <th>Surface</th>
              <th>π₀.₅ (SFT)</th>
              <th>Corrections</th>
              <th>SoftSkill</th>
            </tr>
          </thead>
          <tbody>
            {environments.map(({ name, before, after, corrections }) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>
                  <SurfaceScore wins={before} />
                </td>
                <td>{corrections}</td>
                <td>
                  <SurfaceScore wins={after} />
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">All surfaces</th>
              <td>
                {total("before")}/{trials}
              </td>
              <td>{total("corrections")}</td>
              <td>
                {total("after")}/{trials}
              </td>
            </tr>
          </tfoot>
        </table>
      </details>
      <div className="ss-transfer">
        <h3>Zero-shot transfer and recovery</h3>
        <Tabs defaultValue="objects">
          <TabsList aria-label="Zero-shot transfer and recovery tests">
            <TabsTrigger value="objects">Unseen objects</TabsTrigger>
            <TabsTrigger value="bookmarks">Leaf bookmarks</TabsTrigger>
            <TabsTrigger value="ingredients">New ingredients</TabsTrigger>
            <TabsTrigger value="recovery">Displacement</TabsTrigger>
          </TabsList>
          <TabsPanels>
            <TabsContent value="objects">
              <div className="ss-columns ss-evidence">
                <div>
                  <strong>90/90</strong>
                  <h4>Grasping unseen objects</h4>
                  <p>
                    Half of the trials on each new surface used objects excluded from both
                    demonstrations and online learning. SoftSkill grasped all 23 distinct unseen
                    objects across these 90 trials.
                  </p>
                </div>
                <Sequence
                  frames={[
                    ["transfer-pineapple", "Pineapple"],
                    ["transfer-purple-ball", "Purple ball"],
                    ["transfer-green-tree", "Miniature tree"],
                    ["transfer-pink-box", "Pink box"],
                  ]}
                />
              </div>
            </TabsContent>
            <TabsContent value="bookmarks">
              <div className="ss-evidence ss-video-study ss-leaf-study">
                <div>
                  <strong>30/30</strong>
                  <div>
                    <h4>Turning pages with unseen bookmarks</h4>
                    <p>
                      The robot trained with a single bookmark. It then completed all three stages with
                      30 new leaf bookmarks that varied in shape, colour and stem length, without
                      further adaptation.
                    </p>
                  </div>
                </div>
                <Demonstration
                  src={`${transferBase}/Supplementary%20Video%206.mp4`}
                  label="Page turning with 30 unseen leaf bookmarks"
                  poster={asset("transfer-bookmarks")}
                />
                <LeafBookmarks />
              </div>
            </TabsContent>
            <TabsContent value="ingredients">
              <div className="ss-evidence ss-video-study">
                <div>
                  <strong>4/4</strong>
                  <div>
                    <h4>Rinsing new ingredients</h4>
                    <p>
                      A policy trained only on rice also rinsed mushrooms, cherry tomatoes, blueberries
                      and beans without further adaptation.
                    </p>
                  </div>
                </div>
                <Demonstration
                  src={`${transferBase}/Supplementary%20Video%208.mp4`}
                  label="Rinsing mushrooms, cherry tomatoes, blueberries and beans"
                  poster={asset("transfer-ingredients")}
                />
                <Sequence
                  frames={[
                    ["transfer-mushrooms", "Mushrooms"],
                    ["transfer-tomatoes", "Cherry tomatoes"],
                    ["transfer-blueberries", "Blueberries"],
                    ["transfer-beans", "Beans"],
                  ]}
                />
              </div>
            </TabsContent>
            <TabsContent value="recovery">
              <div className="ss-columns ss-evidence">
                <div>
                  <strong>28/30</strong>
                  <h4>Recovering after object displacement</h4>
                  <p>
                    An operator moved the orange as the hand approached. SoftSkill adjusted its path
                    and placed the orange in the basket in 28 of 30 trials. The SFT policy failed in
                    all 30.
                  </p>
                </div>
                <Sequence
                  frames={[
                    ["reach", "Approach"],
                    ["shift", "Displacement"],
                    ["recover", "Recovery"],
                  ]}
                />
              </div>
            </TabsContent>
          </TabsPanels>
        </Tabs>
      </div>
      <div className="ss-interaction">
        <h3>Human–robot interaction</h3>
        <div className="ss-people">
          <figure className="ss-birthday">
            <Demonstration
              src={`${demoBase}/Supplementary%20Video%209.mp4`}
              poster={asset("demo-party-hat")}
              label="Birthday celebration. The robot places a party hat and dabs cream on the participant’s nose."
            />
            <figcaption>Birthday celebration</figcaption>
          </figure>
          <p>
            A VLA policy guides both demonstrations. During the birthday celebration, the robot places
            a party hat on the participant’s head, then gently dabs cream from the cake onto their nose
            with its index fingertip.
          </p>
          <figure className="ss-handshake">
            <Demonstration
              src={`${demoBase}/Supplementary%20Video%2010.mp4`}
              poster={asset("demo-greeting")}
              label="Human–robot handshake. The robot and participant touch palms, tap the backs of their hands together and finish with a fist bump."
            />
            <figcaption>Human–robot handshake</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default function SoftSkill() {
  return (
    <TaskSelection defaultValue="grasping">
      <article className="ss-page">
        <SectionNavigation />
        <Hero>
          <Teaser>
            <div className="ss-title">
              <div className="ss-field">Soft robotics</div>
              <h1>
                <span className="ss-wordmark">SoftSkill</span>{" "}
                <span>
                  Learning reliable manipulation from{" "}
                  <span className="whitespace-nowrap">real-world</span> interaction through a soft
                  robotic hand
                </span>
              </h1>
              <div className="ss-actions">
                <a href="#overview-video">
                  <Play aria-hidden="true" size={16} fill="currentColor" />
                  Overview video
                </a>
                <a href="#policy-rollouts">
                  Experiments <ArrowDown aria-hidden="true" size={16} />
                </a>
                <button type="button" disabled>
                  <CodeXml aria-hidden="true" size={17} />
                  <span>
                    Code <small>(coming soon)</small>
                  </span>
                </button>
                <button type="button" disabled>
                  <Database aria-hidden="true" size={16} />
                  <span>
                    Dataset <small>(coming soon)</small>
                  </span>
                </button>
              </div>
            </div>
          </Teaser>
          <div className="ss-metrics">
            <TaskLink task="grasping">
              <strong>
                30<span>/</span>30
              </strong>
              <span>Adaptive grasping in the original environment</span>
            </TaskLink>
            <TaskLink task="page-turning">
              <strong>
                30<span>/</span>30
              </strong>
              <span>Bookmark-aware page turning in three stages</span>
            </TaskLink>
            <a href="#generalization-and-robustness">
              <strong>
                180<span>/</span>180
              </strong>
              <span>Grasping after adaptation to six new environments</span>
            </a>
          </div>
        </Hero>

        <div className="ss-body">
          <section id="highlights">
            <Heading id="highlights" title="Overview">
              SoftSkill combines a soft pneumatic hand with reusable motion primitives. A
              vision–language–action (VLA) policy learns from demonstrations to coordinate the arm and
              hand. At each critical stage, reinforcement learning refines the robot’s movements
              through real-world interaction.
            </Heading>
            <Demonstration
              id="overview-video"
              label="SoftSkill overview and real-world manipulation demonstrations"
              poster="/SoftSkill/overview-poster.jpg"
              src="https://ik.imagekit.io/ivdu2ebey/Supplementary%20Video%201.mp4"
            />
          </section>

          <TaskResults />
          <SoftHand />
          <MotionPrimitives />
          <Methodology />
          <Transfer />

          <footer className="ss-footer">
            <a href="#softskill" aria-label="SoftSkill, back to top">
              SoftSkill
            </a>
            <span>2026</span>
          </footer>
        </div>
      </article>
    </TaskSelection>
  );
}
