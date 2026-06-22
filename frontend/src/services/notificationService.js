// Centralisation de la configuration des notifications de l'application.
// Si vous utilisez une librairie comme react-toastify ou react-hot-toast, vous pouvez l'encapsuler ici.

const notificationService = {
    success: (message) => {
      // Remplacer par votre logique UI préférée (Console log pour la structure de base)
      console.log(`%c[SUCCÈS] ${message}`, 'color: #2e7d32; font-weight: bold;');
      // Exemple d'implémentation native si aucune lib n'est installée :
      // alert(`Succès : ${message}`);
    },
    
    error: (message) => {
      console.log(`%c[ERREUR] ${message}`, 'color: #d32f2f; font-weight: bold;');
    },
    
    info: (message) => {
      console.log(`%c[INFO] ${message}`, 'color: #0288d1; font-weight: bold;');
    },
    
    warn: (message) => {
      console.log(`%c[AVERTISSEMENT] ${message}`, 'color: #f57c00; font-weight: bold;');
    }
  };
  
  export default notificationService;