import notificationService from '../services/notificationService';

/**
 * Crochet d'interconnexion unifié pour l'affichage des Toasts système au MEDD
 */
export const useNotification = () => {
  return {
    success: (msg) => notificationService.success(msg),
    error: (msg) => notificationService.error(msg),
    info: (msg) => notificationService.info(msg),
    warn: (msg) => notificationService.warn(msg)
  };
};

export default useNotification;