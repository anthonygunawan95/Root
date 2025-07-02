import mixpanel, { Config } from "mixpanel-browser";

/**
 * AnalyticsEvent defines the set of allowed event names for tracking analytics.
 *
 * Add new event names as needed to maintain type safety and consistency across your project.
 *
 * @example
 * tracker.track("Page View");
 * tracker.track("Button Click", { buttonName: "Save" });
 */
export type AnalyticsEvent =
  | "Page View"
  | "Button Click"
  | "Product View"
  | "Product Click"
  | "Product Purchase"
  // Add more as needed
  ;

/**
 * AnalyticsProps defines the shape of properties that can be attached to analytics events or user profiles.
 *
 * TODO: define standard properties, not using generic
 *
 * @example
 * tracker.track("Page View", { page: "/home", referrer: "google" });
 * tracker.identify(user.id, { email: user.email, plan: user.plan });
 */
export interface AnalyticsProps {
  [key: string]: any;
}

class Tracker {

  /**
   * Initializes Mixpanel analytics with the given token and configuration.
   * Sets debug mode based on environment, and customizes persistence settings.
   *
   * @param token - Your Mixpanel project token.
   * @param config - (Optional) Additional Mixpanel configuration.
   *
   * @example
   * tracker.init(import.meta.env.VITE_MIXPANEL_TOKEN);
   */
  init(token: string, config?: Config) {
    const isDev = import.meta.env.MODE === 'development' || process.env.NODE_ENV === 'development';
    mixpanel.init(token, { debug: isDev, ignore_dnt: true, persistence: 'localStorage', persistence_name: 'mp_rootcreator', ...config });
  }

  /**
   * Tracks a custom event in Mixpanel with optional properties.
   *
   * @param event - The event name (must be a valid AnalyticsEvent).
   * @param properties - (Optional) Additional event properties.
   *
   * @example
   * tracker.track("Button Click", { buttonName: "Save" });
   */
  track(event: AnalyticsEvent, properties?: AnalyticsProps) {
    mixpanel.track(event, properties);
  }

  /**
   * Tracks an event only once per session (using sessionStorage).
   * Useful for events like "App Loaded" or "First Visit".
   *
   * @param event - The event name (must be a valid AnalyticsEvent).
   * @param properties - (Optional) Additional event properties.
   *
   * @example
   * tracker.trackOncePerSession("App Loaded");
   */
  trackOncePerSession(event: AnalyticsEvent, properties?: AnalyticsProps) {
    const key = `mp_rootcreator_tracked_${event}`;
    if (!sessionStorage.getItem(key)) {
      this.track(event, properties);
      sessionStorage.setItem(key, "1");
    }
  }

  /**
   * Identifies the current user in Mixpanel and optionally sets user profile properties.
   *
   * Call this after a user logs in or registers to associate analytics data with their user ID.
   * You can also provide additional properties to enrich the user's profile in Mixpanel.
   *
   * @param userId - The unique identifier for the user (e.g., user.id)
   * @param props - (Optional) An object containing user properties (e.g., email, name, plan)
   *
   * @example
   * // Basic usage with only user ID
   * tracker.identify(user.id);
   *
   * // With additional user properties
   * tracker.identify(user.id, { email: user.email, name: user.name, plan: user.plan });
   */
  identify(userId: string, props?: AnalyticsProps) {
    mixpanel.identify(userId);
    if (props) mixpanel.people.set(props);
  }

  /**
   * Sets Mixpanel super properties, which are sent with all future events.
   *
   * @param props - An object containing properties to set as super properties.
   *
   * @example
   * tracker.setSuperProperties({ theme: "dark", locale: "en-US" });
   */
  setSuperProperties(props: AnalyticsProps) {
    mixpanel.register(props);
  }
}

// Export a singleton instance
export const tracker = new Tracker();

/**
 * Usage Example:
 * import { tracker } from "@/utils/tracker";
 * tracker.init(import.meta.env.VITE_MIXPANEL_TOKEN);
 * tracker.track("Creator Home", { themeId, slug });
 * tracker.trackOncePerSession("App Loaded");
 * tracker.identify(user.id);
 * tracker.identify(user.id, { email: user.email, name: user.name, plan: user.plan });
 */
