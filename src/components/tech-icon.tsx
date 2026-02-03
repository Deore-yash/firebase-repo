import { cn } from "@/lib/utils";

const iconProps = {
    className: "h-12 w-12 text-muted-foreground group-hover:text-primary transition-colors",
};

export const HtmlIcon = () => (
  <svg {...iconProps} stroke="currentColor" fill="none" strokeWidth="1" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 4.25l-2.09 15.5-5.91 1.75-5.91-1.75-2.09-15.5h16zM8.09 14.25h2.16l.18-2.3h-2.34l.18-2.3h4.63l-.18 2.3h-2.33l-.27 3.25 2.6.75 2.6-.75.36-3.8h-7.8l-.55-6.15h10.45l-1.54 11.25-4.41 1.25-4.41-1.25-.36-4.3z"></path>
  </svg>
);

export const CssIcon = () => (
  <svg {...iconProps} stroke="currentColor" fill="none" strokeWidth="1" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 4.25l-2.09 15.5-5.91 1.75-5.91-1.75-2.09-15.5h16zM15.91 9.25h-4.33l.18-2.3h4.33l-.18 2.3zM15 14.25h-2.83l-.18 2.3-2.5.75-2.5-.75-.18-2.3h7.19z"></path>
  </svg>
);

export const JsIcon = () => (
  <svg {...iconProps} stroke="currentColor" fill="none" strokeWidth="0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M20,4H4A2,2,0,0,0,2,6v12a2,2,0,0,0,2,2h16a2,2,0,0,0,2-2V6A2,2,0,0,0,20,4ZM14,15.5a.5.5,0,0,1-1,0V15a1,1,0,0,0-2,0v.5a.5.5,0,0,1-1,0V15a2,2,0,0,1,4,0Zm-5-1a.5.5,0,0,1-.5.5h-2a.5.5,0,0,1,0-1h1.5V10h-1a.5.5,0,0,1,0-1h1.5a.5.5,0,0,1,.5.5Z"></path>
  </svg>
);

export const ReactIcon = () => (
  <svg {...iconProps} stroke="currentColor" fill="none" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="2" strokeWidth="1.5"></circle>
    <ellipse cx="12" cy="12" rx="11" ry="4" strokeWidth="1.5"></ellipse>
    <ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(60 12 12)" strokeWidth="1.5"></ellipse>
    <ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(120 12 12)" strokeWidth="1.5"></ellipse>
  </svg>
);

export const NextjsIcon = () => (
  <svg {...iconProps} stroke="currentColor" fill="none" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.13,12.56,8.23,3.78a.33.33,0,0,0-.56.24V20a.33.33,0,0,0,.56.24l6.9-8.78A.78.78,0,0,0,15.13,12.56Z"></path><path d="M15.5,3.75h-2.2V20.25h2.2Z"></path>
  </svg>
);

export const TailwindIcon = () => (
  <svg {...iconProps} stroke="currentColor" fill="none" strokeWidth="0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c-1.2,4.8,1.6,8,6,8s7.2-3.2,6-8C17.201,6.4,15.201,4.8,12.001,4.8z M12.001,15.6c-1.6,0-2.8-1.2-2.8-2.8s1.2-2.8,2.8-2.8c1.6,0,2.8,1.2,2.8,2.8S13.601,15.6,12.001,15.6z"></path><path d="M6.001,12c-1.6,0-2.8-1.2-2.8-2.8S4.401,6.4,6.001,6.4s2.8,1.2,2.8,2.8S7.601,12,6.001,12z"></path><path d="M18.001,12c-1.6,0-2.8-1.2-2.8-2.8s1.2-2.8,2.8-2.8c1.6,0,2.8,1.2,2.8,2.8S19.601,12,18.001,12z"></path>
  </svg>
);

export const NodeIcon = () => (
    <svg {...iconProps} stroke="currentColor" fill="none" strokeWidth="0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.29,18.84,14.33,5.2a2.38,2.38,0,0,0-4.66,0L3.71,18.84A2.38,2.38,0,0,0,6,22H18A2.38,2.38,0,0,0,20.29,18.84ZM12.53,13.2,10,14.65v3.13H8.72V15.7L6.85,14.7V11.33l4.62-2.67.1,0,.1.05,4.61,2.67V14.7L14.4,15.7V17.78H13.15V14.65l-2.4-1.39Z"></path>
    </svg>
);
  
export const FirebaseIcon = () => (
    <svg {...iconProps} stroke="currentColor" fill="none" strokeWidth="0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="m19.4,5.4-11-4.2a.5.5,0,0,0-.6.6l3.5,12.8-3.5-2.2a.5.5,0,0,0-.6.6l5.7,9.7a.5.5,0,0,0,.9-.2l7.1-17.1a.5.5,0,0,0-.5-.6Z"></path>
    </svg>
);

export const GitIcon = () => (
    <svg {...iconProps} stroke="currentColor" fill="none" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M21.12,10.19,13.81,2.88a2.33,2.33,0,0,0-3.3,0L2.88,10.51a2.33,2.33,0,0,0,0,3.3l7.32,7.32a2.33,2.33,0,0,0,3.3,0l7.62-7.62a2.34,2.34,0,0,0,0-3.32ZM10,18a2,2,0,1,1,2-2A2,2,0,0,1,10,18ZM10,9a2,2,0,1,1,2-2A2,2,0,0,1,10,9Zm5,5a2,2,0,1,1,2-2A2,2,0,0,1,15,14Z"></path>
    </svg>
);
