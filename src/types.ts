
/** ממשק המייצג משימה */
export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

/** ממשק המייצג ציטוט השראה */
export interface Quote {
  content: string;
  author: string;
}

/** מבנה התשובה מהשרת */
export interface QuoteApiResponse {
  quote: {
    content: string;
    author: {
      name: string;
    };
  };
}

/** אפשרויות סינון משימות */
export type Filter = 'all' | 'completed' | 'incomplete';
