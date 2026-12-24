// Central list of site photography.
// Stock photos (Unsplash License) used as generic illustrations — they are not
// presented as NUVOSID Technology's office or team. Swap in real photos (same file
// names) when available. See src/assets/stock/CREDITS.md.
// Static imports let next/image generate size info and a blur-up placeholder.
import heroTeamJpg from "@/assets/stock/hero-team.jpg";
import clientMeetingJpg from "@/assets/stock/client-meeting.jpg";
import analyticsLaptopJpg from "@/assets/stock/analytics-laptop.jpg";
import codeDarkJpg from "@/assets/stock/code-dark.jpg";
import officeHallJpg from "@/assets/stock/office-hall.jpg";
import officeLoftJpg from "@/assets/stock/office-loft.jpg";
import officeWindowJpg from "@/assets/stock/office-window.jpg";
import serviceCloudJpg from "@/assets/stock/service-cloud.jpg";
import serviceEcommerceJpg from "@/assets/stock/service-ecommerce.jpg";
import serviceMobileJpg from "@/assets/stock/service-mobile.jpg";
import serviceSoftwareJpg from "@/assets/stock/service-software.jpg";
import serviceUiuxJpg from "@/assets/stock/service-uiux.jpg";
import serviceWebappJpg from "@/assets/stock/service-webapp.jpg";
import serviceWebsiteJpg from "@/assets/stock/service-website.jpg";
import teamCollabJpg from "@/assets/stock/team-collab.jpg";
import teamDiscussionJpg from "@/assets/stock/team-discussion.jpg";
import teamLaptopsJpg from "@/assets/stock/team-laptops.jpg";
import teamMeetingJpg from "@/assets/stock/team-meeting.jpg";
import teamPresentationJpg from "@/assets/stock/team-presentation.jpg";
import teamWorkshopJpg from "@/assets/stock/team-workshop.jpg";

const img = (src, alt) => ({ src, alt });

export const images = {
  heroTeam: img(heroTeamJpg, "Development team working together on laptops"),
  clientMeeting: img(clientMeetingJpg, "Client and consultant celebrating a successful project meeting"),
  teamLaptops: img(teamLaptopsJpg, "Team collaborating around laptops at a shared table"),
  teamCollab: img(teamCollabJpg, "Two developers reviewing code together on a monitor"),
  teamWorkshop: img(teamWorkshopJpg, "Product workshop with sticky notes on a whiteboard"),
  officeLoft: img(officeLoftJpg, "Bright open-plan studio workspace"),
  officeWindow: img(officeWindowJpg, "Quiet desk by large office windows"),
  officeHall: img(officeHallJpg, "Modern office corridor"),
  teamPresentation: img(teamPresentationJpg, "Team presentation in an open studio"),
  teamMeeting: img(teamMeetingJpg, "Planning meeting around a conference table"),
  teamDiscussion: img(teamDiscussionJpg, "Small team discussion over laptops"),
  codeDark: img(codeDarkJpg, "Source code on a laptop screen in a dark room"),
  analyticsLaptop: img(analyticsLaptopJpg, "Analytics dashboard open on a laptop"),
};

// Keyed by service id (homeServices in src/data/services.js)
export const serviceImages = {
  "business-websites": img(serviceWebsiteJpg, "Laptop showing website code on a clean desk"),
  ecommerce: img(serviceEcommerceJpg, "Customer paying at a shop counter"),
  "web-applications": img(serviceWebappJpg, "Web application dashboard with charts"),
  redesign: img(serviceUiuxJpg, "Designer sketching wireframes on paper"),
  maintenance: img(serviceSoftwareJpg, "Close-up of application source code"),
  cloud: img(serviceCloudJpg, "Server racks in a data centre"),
  "social-media": img(serviceMobileJpg, "Smartphone in hand next to a laptop"),
  branding: img(teamWorkshopJpg, "Brand workshop with sticky notes on a whiteboard"),
};
