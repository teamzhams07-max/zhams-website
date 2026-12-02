// AI assistants and chatbots. Shown on /services/ai-assistants, the home page band and the Work page.
// Everything listed here is something the assistant really does today. Keep it that way.

export const assistantsPage = {
  href: "/services/ai-assistants",
  name: "AI assistants",
  /** Assistants are software, so they sit under the custom software activity */
  code: "62011",
  short: "Chat and voice assistants that answer, book and remember.",
};

export type Capability = { title: string; text: string };

export type Assistant = {
  id: string;
  name: string;
  /** Where it lives, as shown publicly */
  kind: string;
  tagline: string;
  summary: string;
  capabilities: Capability[];
  facts: { term: string; value: string }[];
  /** Live URL, when there is one */
  url?: string;
  caseStudy?: string;
  /** The Z-Hams assistant it was adapted from */
  basedOn?: "naura";
};

/**
 * Naura AI: the AI assistant Z-Hams built first. Client assistants such as JASS JR are versions of it.
 * Only describe what is confirmed; add more capabilities here as they are written up.
 */
export const naura = {
  id: "naura",
  name: "Naura AI",
  kind: "Our original AI assistant",
  summary:
    "Naura AI is the assistant we built first, and the base we adapt for clients. Each version gets its own name, look and knowledge of the business it works for, and we decide with the client how it answers: live AI, or answers written in advance and approved.",
  versions: ["JASS JR · JASS Hospital, Chennai"],
};

export const sana: Assistant = {
  id: "sana",
  name: "Sana",
  kind: "Our model assistant · built in-house",
  tagline: "A voice-first work assistant with a face.",
  summary:
    "Sana is the assistant we built for ourselves, to show what an AI assistant can do when it's designed properly. You talk, she listens, thinks and answers out loud, in English or Tamil, and she can act on what you ask: read your inbox, draft the reply, set the reminder.",
  capabilities: [
    {
      title: "Talks and listens",
      text: "Say “Hey Sana” and speak. She replies out loud, and her animated face shows when she's listening, thinking and speaking.",
    },
    {
      title: "English and Tamil",
      text: "Replies in the language you use, including Tanglish, in natural spoken Tamil.",
    },
    {
      title: "Daily and weekly briefings",
      text: "Reads your Gmail and sorts it: what needs you, what you're waiting on, opportunities, and what you can skim.",
    },
    {
      title: "Finds any email",
      text: "Ask about a sender, a subject or last week's thread and she searches the inbox for you.",
    },
    {
      title: "Drafts emails and WhatsApp messages",
      text: "Writes the reply and hands you a ready-to-send card: one tap opens it in Gmail or WhatsApp.",
    },
    {
      title: "Tasks and reminders",
      text: "Keeps your to-do list with due dates, adds reminders to Google or phone calendars, and can send them to WhatsApp on time.",
    },
    {
      title: "Draws images",
      text: "Ask for a logo, icon or poster idea and get an original vector drawing in the chat, ready to download.",
    },
    {
      title: "Remembers conversations",
      text: "Every chat is saved, so you can pick up a thread where you left it.",
    },
  ],
  facts: [
    { term: "Type", value: "AI-powered" },
    { term: "Talks in", value: "English · தமிழ்" },
    { term: "Connects to", value: "Gmail · Calendar · WhatsApp" },
    { term: "Status", value: "Working model" },
  ],
};

export const jassJr: Assistant = {
  id: "jass-jr",
  name: "JASS JR",
  kind: "Built on Naura AI · live on the JASS Hospital website",
  tagline: "A hospital helper that books visits and knows when to say “call 108”.",
  summary:
    "JASS JR is our Naura AI, adapted for a hospital. It sits on every page of the JASS Hospital website, greets visitors, shows them around, and walks them through booking a visit or sending an enquiry, by text or by voice. For a hospital we made its answers pre-written and checked, so it never makes things up, and every chat stays in the visitor's browser.",
  basedOn: "naura",
  capabilities: [
    {
      title: "Books appointments by chat",
      text: "Guides visitors through booking a clinic or home visit, one question at a time, and sends it to the front desk.",
    },
    {
      title: "Fills forms with you",
      text: "Booking, enquiry and job application forms, completed as a conversation instead of a wall of fields.",
    },
    {
      title: "Emergency first",
      text: "One tap shows “call 108 for an ambulance”, a direct call to the hospital, and directions, with no menus in the way.",
    },
    {
      title: "A guided tour",
      text: "Introduces itself to new visitors and points out where everything is on the website.",
    },
    {
      title: "Remembers your appointments",
      text: "Visits booked on that phone or computer are listed when the visitor comes back.",
    },
    {
      title: "Speak or listen",
      text: "Visitors can talk instead of typing, and switch on read-aloud to hear every reply.",
    },
    {
      title: "Health tips and hospital info",
      text: "Everyday health tips, specialities, timings and how to reach the hospital, clearly labelled “not a doctor”.",
    },
    {
      title: "Private by design",
      text: "Pre-written, approved answers. Chats are never sent to an AI service; bookings go only to the hospital.",
    },
  ],
  facts: [
    { term: "Type", value: "Scripted" },
    { term: "Client", value: "JASS Hospital, Chennai" },
    { term: "Handles", value: "Booking · Forms · Emergencies" },
    { term: "Status", value: "Live" },
  ],
  url: "https://jasshospital.in",
  caseStudy: "/work/jass-hospital",
};

export const assistants = [sana, jassJr];
