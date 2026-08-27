export const formatDate = (dateStr: string | undefined): string => {
    // Ensure dateStr is valid
    if (!dateStr || typeof dateStr !== 'string') {
      throw new Error("Invalid date string provided");
    }
  
    const [day, month, year] = dateStr.split('-').map(Number);
  
    // Ensure parsed day, month, and year are valid
    if (!day || !month || !year) {
      throw new Error("Invalid date components in the provided string");
    }
  
    // Create a new Date object
    const date = new Date(year, month - 1, day);
  
    // Check if the date is valid
    if (isNaN(date.getTime())) {
      throw new Error("Invalid date object created from the string");
    }
  
    // Define options for the date format
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    };
  
    // Return the formatted date
    return new Intl.DateTimeFormat('en-US', options).format(date);
  };


  export const getRelativeTime = (dateStr: string | number | Date): string => {
    // Ensure date is a valid Date object
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
      throw new Error("Invalid date provided");
    }
  
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
    // Handle different time ranges
    if (diffInSeconds < 60) {
      return diffInSeconds <= 0 ? "just now" : `${diffInSeconds} sec ago`;
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes} min ago`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours} hours ago`;
    } else {
      const days = Math.floor(diffInSeconds / 86400);
      return `${days} days ago`;
    }
  };