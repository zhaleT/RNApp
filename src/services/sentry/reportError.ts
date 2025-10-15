import * as Sentry from '@sentry/react-native';

export const reportErrorWithUserFeedback = (
  error: Error,
  user?: { fullName?: string; email?: string },
) => {
  const eventId = Sentry.captureException(error);

  if (user && eventId) {
    Sentry.captureUserFeedback({
      event_id: eventId,
      name: user.fullName || 'Unknown',
      email: user.email || 'no-email@example.com',
      comments: error.message,
    });
  }
};
