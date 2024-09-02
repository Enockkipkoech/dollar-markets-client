export interface LayoutProps {
    title?: string;
    description?: string;
    // navbar?: React.ReactNode;
    // bottomNav?: React.ReactNode;
    footer?: React.ReactNode;
    children: React.ReactNode;
    data?: any;
    imageURl?: any;
    navigationbar?: React.ReactNode;
    defaultTitle?: string;
    websiteUrl?: string;
    defaultDescription?: string;
  }