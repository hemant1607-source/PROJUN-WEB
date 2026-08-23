import { LocalNotifications, ScheduleOptions } from '@capacitor/local-notifications';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { Reminder } from '../types';

export const nativeService = {
  isNative(): boolean {
    return Capacitor.isNativePlatform();
  },

  // Initialize Native Features on App Launch
  async initializeApp(onBackPress?: () => boolean): Promise<void> {
    if (!this.isNative()) return;

    try {
      // 1. Hide Splash Screen smoothly
      await SplashScreen.hide();
    } catch (e) {
      console.warn('Splash screen hide error:', e);
    }

    try {
      // 2. Set Status Bar Appearance
      await StatusBar.setStyle({ style: Style.Light });
      if (Capacitor.getPlatform() === 'android') {
        await StatusBar.setBackgroundColor({ color: '#2563EB' });
      }
    } catch (e) {
      console.warn('Status bar styling error:', e);
    }

    try {
      // 3. Create Notification Channel for Android
      await LocalNotifications.createChannel({
        id: 'projun_reminders',
        name: 'Daily Reminders & Medications',
        description: 'Notifications for medications, brain exercises, hydration, and daily check-ins',
        importance: 5,
        visibility: 1,
        vibration: true,
        sound: 'res_chime.wav',
      });
    } catch (e) {
      console.warn('Notification channel error:', e);
    }

    try {
      // 4. Handle Hardware Back Button
      App.addListener('backButton', ({ canGoBack }) => {
        if (onBackPress && onBackPress()) {
          // Handled by application
          return;
        }
        if (canGoBack) {
          window.history.back();
        } else {
          App.exitApp();
        }
      });
    } catch (e) {
      console.warn('Back button listener error:', e);
    }
  },

  // Notification Permissions
  async requestNotificationPermissions(): Promise<boolean> {
    if (!this.isNative()) {
      if ('Notification' in window) {
        const res = await window.Notification.requestPermission();
        return res === 'granted';
      }
      return false;
    }

    try {
      const status = await LocalNotifications.checkPermissions();
      if (status.display === 'granted') return true;

      const requested = await LocalNotifications.requestPermissions();
      return requested.display === 'granted';
    } catch (e) {
      console.warn('Error requesting notification permissions:', e);
      return false;
    }
  },

  // Schedule a Native Reminder Notification
  async scheduleReminder(reminder: Reminder): Promise<void> {
    const hasPermission = await this.requestNotificationPermissions();
    if (!hasPermission) return;

    const id = Math.abs(this.hashCode(reminder.id));
    const [hours, minutes] = reminder.time.split(':').map(Number);

    const now = new Date();
    const scheduledDate = new Date();
    scheduledDate.setHours(hours || 9, minutes || 0, 0, 0);

    // If time has already passed today, schedule for tomorrow
    if (scheduledDate <= now) {
      scheduledDate.setDate(scheduledDate.getDate() + 1);
    }

    const title = this.getReminderTitle(reminder);
    const body = reminder.title || 'It is time for your scheduled activity!';

    if (this.isNative()) {
      try {
        const options: ScheduleOptions = {
          notifications: [
            {
              id,
              title,
              body,
              channelId: 'projun_reminders',
              schedule: {
                at: scheduledDate,
                allowWhileIdle: true,
              },
              sound: 'res_chime.wav',
              extra: { reminderId: reminder.id },
            },
          ],
        };
        await LocalNotifications.schedule(options);
      } catch (e) {
        console.warn('Failed to schedule native notification:', e);
      }
    } else if ('Notification' in window && window.Notification.permission === 'granted') {
      const delay = scheduledDate.getTime() - now.getTime();
      if (delay > 0 && delay < 24 * 60 * 60 * 1000) {
        setTimeout(() => {
          new window.Notification(title, {
            body,
            icon: '/assets/logo.png',
          });
        }, delay);
      }
    }
  },

  // Trigger Immediate Notification
  async sendInstantNotification(title: string, body: string): Promise<void> {
    const hasPermission = await this.requestNotificationPermissions();
    if (!hasPermission) return;

    if (this.isNative()) {
      try {
        await LocalNotifications.schedule({
          notifications: [
            {
              id: Math.floor(Math.random() * 100000),
              title,
              body,
              channelId: 'projun_reminders',
              schedule: { at: new Date(Date.now() + 500) },
            },
          ],
        });
      } catch (e) {
        console.warn('Instant notification error:', e);
      }
    } else if ('Notification' in window && window.Notification.permission === 'granted') {
      new window.Notification(title, { body, icon: '/assets/logo.png' });
    }
  },

  // Cancel Scheduled Notification
  async cancelReminder(reminderId: string): Promise<void> {
    if (!this.isNative()) return;
    try {
      const id = Math.abs(this.hashCode(reminderId));
      await LocalNotifications.cancel({ notifications: [{ id }] });
    } catch (e) {
      console.warn('Failed to cancel notification:', e);
    }
  },

  // Native Haptic Vibration Feedback
  async hapticTap(): Promise<void> {
    if (this.isNative()) {
      try {
        await Haptics.impact({ style: ImpactStyle.Light });
      } catch {}
    } else if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(15);
    }
  },

  async hapticSuccess(): Promise<void> {
    if (this.isNative()) {
      try {
        await Haptics.notification({ type: NotificationType.Success });
      } catch {}
    } else if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([30, 50, 60]);
    }
  },

  async hapticWarning(): Promise<void> {
    if (this.isNative()) {
      try {
        await Haptics.notification({ type: NotificationType.Warning });
      } catch {}
    } else if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([50, 40, 50]);
    }
  },

  // Helper title based on category
  getReminderTitle(reminder: Reminder): string {
    switch (reminder.category) {
      case 'medication':
        return '💊 Medication Reminder';
      case 'hydration':
        return '💧 Hydration Time';
      case 'meal':
        return '🍽️ Meal Time';
      case 'activity':
        return '🧠 Daily Brain Exercise';
      case 'walk':
        return '🚶 Fresh Air & Walk';
      case 'family':
        return '📞 Family & Social Time';
      case 'appointment':
        return '📅 Upcoming Appointment';
      default:
        return '⏰ Projun Daily Reminder';
    }
  },

  // Generate 32-bit int from string
  hashCode(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0;
    }
    return Math.abs(hash) || 1;
  },
};
