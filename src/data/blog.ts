
export interface Post {
  slug: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  featured: boolean;
  body: string;
  minutes: number;
}

const portfolioBody = `
A personal portfolio sounds simple enough in theory: introduce yourself, list your skills, display a few projects and give people a way to contact you. But when I started building mine, I realised I didn't want another website that felt like a digital résumé with a navigation bar. I wanted something that could introduce me as an engineering student while still making room for the things that exist outside a classroom or a project submission. 

Technology, research, writing, design, experiments, half-formed ideas and the occasional creative detour. I didn't want to separate these parts of myself simply because they belonged to different categories. That became the starting point of this portfolio.

### From an idea to an actual structure

I built the website using React, TypeScript and Vite. React allowed me to divide the experience into reusable components, TypeScript helped maintain consistency across the codebase, and Vite made the development process considerably smoother.

Rather than putting everything on one long page, I organised the portfolio around distinct sections. The introduction establishes who I am, education and skills provide the academic and technical context, and projects offer a closer look at the things I've worked on. Experience and IndiaAI Pulse have their own spaces, while Creative Corner brings together the more personal side of my interests.

This structure was intentional. I wanted visitors to be able to explore one part of my work without having to navigate through an unrelated collection of information. It also made development easier to manage. Each section could evolve independently without requiring the entire website to be rebuilt every time I changed something.

### Designing different worlds within one website

One of the most interesting parts of this project was figuring out how the website should feel. I experimented with colour palettes, typography, backgrounds, spacing and small interactions until the sections began developing their own visual identities.

The professional sections needed to remain clean and easy to navigate. IndiaAI Pulse took on a darker, galaxy-inspired visual direction, reflecting its focus on artificial intelligence and the Indian technology ecosystem. Creative Corner moved in the opposite direction, with a brighter palette, editorial typography and a more expressive atmosphere.

I also paid attention to the details that are easy to overlook when looking at a static screenshot: hover states, transitions, responsive behaviour, section spacing and how elements behave when someone actually interacts with them.

The typography became particularly important. I liked the contrast between expressive serif headings and simpler sans-serif text. It gave the website a slightly editorial character without sacrificing readability.

### The parts that took more than one attempt

The development process was not a straight line from a design idea to a finished website. Some visual decisions looked convincing in isolation but did not work as well once they were placed alongside the rest of the page. Certain layouts needed restructuring, spacing had to be reconsidered, and interactions required repeated adjustments.

Working with separate components also meant keeping track of how changes in one place affected another. A seemingly small change to a component or stylesheet could alter the appearance of an entire section.

I gradually became more deliberate about separating content, presentation and component logic. It made the code easier to maintain and made visual experimentation less intimidating. That process taught me something important: building a website is not just about making individual elements look good. It is about making them work together.

### A portfolio that can keep changing

I don't see this website as a finished catalogue of everything I have achieved. It is closer to an evolving record of what I am learning, building, researching and exploring. A new technical project can be added as I gain experience. New articles can capture lessons from experiments, and Creative Corner can make room for writing and other interests.

I also wanted the website to reflect a belief that has become increasingly important to me: technical ability and creativity do not have to occupy separate worlds. An engineering student can enjoy writing. Someone interested in artificial intelligence can care about visual design. A project can be technically challenging and personally meaningful at the same time.

This portfolio is my attempt to bring those things together in one place. There is still plenty I would like to improve, experiment with and add. And perhaps that is exactly how it should be. The website is meant to grow alongside me, not pretend that the learning process has already ended.
`;

const rfidBody = `
Before working on the RFID Smart Attendance System, electronics mostly existed for me as circuit diagrams, component names and concepts that I encountered while studying. I knew what resistors, LEDs and microcontrollers were supposed to do in theory.  But recognising a component in a diagram and understanding how to work with the actual object are two very different experiences. This project was my first proper opportunity to bridge that gap.

### First, understanding what I was holding

I didn't want to begin by blindly connecting components and hoping the circuit would work. I wanted to understand the individual parts before trying to make them work together. I started identifying the components I had, using their images as references and asking ChatGPT to explain each one individually. I focused on what a component was, what its purpose was in the system and why it was needed.

Breaking the project into smaller questions made the process much easier to approach. Instead of looking at the entire circuit as one complicated arrangement, I could understand its building blocks first. It also made me realise how much practical knowledge sits between knowing a component's name and actually knowing how to use it.

### The component shortage nobody puts in the project diagram

My original plan was to follow the project requirements and work through the build systematically. However, halfway through, I realised that I was missing several components. That changed the way I approached the project. A circuit diagram can show exactly what a system needs, but a real project also depends on what is available on your desk. I had to reconsider the resources I had, understand which parts were essential and rethink how I could proceed without treating the original plan as something that could never change.

It was a useful reminder that practical engineering involves more than following instructions. You have to assess constraints, identify alternatives and understand the consequences of your decisions. I also learnt to pay much closer attention to component availability before starting a build. It is a small planning step, but one that can save a surprising amount of time later.

### Connecting the hardware to something useful

I didn't want the attendance system to remain just an electronics circuit. The information collected by the system needed a way to be viewed and understood. That led me to work on a Python interface and dashboard for displaying attendance information. This introduced another dimension to the project. The hardware side dealt with the physical system and its components, while the software side focused on presenting the information in a useful format.

Thinking about both parts together helped me understand why hardware and software integration matters. A system can collect information, but the way that information is organised and displayed is equally important to the person using it. It also gave me an opportunity to explore how programming could complement what I was learning through electronics.

### A small LED, a surprisingly memorable moment

One of my favourite moments during the process was seeing the LED light up. It might not sound particularly impressive when described on its own. After all, an LED is one of the simplest components in an electronics project. But the experience felt different because I had spent time understanding the components, figuring out their roles and working through the uncertainty of the build. Seeing a small part of the circuit respond made the learning feel tangible. It was a reminder that progress in practical work does not always arrive as one dramatic breakthrough. Sometimes it is a tiny indication that something you have been trying to understand is beginning to make sense.

### What my first electronics project taught me

The RFID Smart Attendance System introduced me to several aspects of practical engineering that I could not have understood as clearly from theory alone. I learnt to identify unfamiliar components, break a larger problem into manageable questions, account for resource constraints and think about how hardware and software can work together.

I also became more comfortable with not knowing everything at the beginning. There were things I had to look up, concepts I needed explained more than once and decisions I had to reconsider along the way. That is probably the lesson I value most from this experience.

I started with components that I was still learning to recognise and a project whose complete working system I did not yet understand. By approaching it one question at a time, I began connecting the individual pieces into a much clearer picture. It was my first meaningful step into practical electronics, and it made me considerably more curious about what I could build next.
`;

const makePost = (
  post: Omit<Post, 'minutes'>
): Post => ({
  ...post,
  minutes: Math.max(
    1,
    Math.ceil(post.body.trim().split(/\s+/).length / 220)
  ),
});

export const posts: Post[] = [
  makePost({
    slug: 'how-this-portfolio-was-built',
    title: 'How this portfolio was built',
    category: 'Project documentation',
    date: '2026-12-13',
    summary:
      'Building a personal space with React, TypeScript and Vite, balancing engineering, artificial intelligence, visual design and creative expression.',
    featured: true,
    body: portfolioBody,
  }),
  makePost({
    slug: 'rfid-smart-attendance-system',
    title: 'My first steps into electronics: the RFID attendance system',
    category: 'Learning experiences',
    date: '2026-12-24',
    summary:
      'My first practical electronics experience: identifying unfamiliar components, navigating missing resources, exploring a Python dashboard and learning through the process.',
    featured: false,
    body: rfidBody,
  }),
];

export const formatDate = (iso: string) => {
  const d = new Date(`${iso}T00:00:00`);

  return Number.isNaN(d.getTime())
    ? 'Publication date to come'
    : d.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
};
