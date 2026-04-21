import styles from './LocationInfo.module.css';

export function LocationInfo() {
  return (
    <div className={styles.container}>
      
      {/* Contact Metadata Block */}
      <div className={styles.card}>
        <h2 className={styles.title}>Visit Us</h2>

        <div className={styles.infoBlock}>
          <p className={styles.label}>Location</p>
          <p className={styles.text}>
            123 Culinary Avenue
            <br />
            New York, NY 10012
          </p>
        </div>

        <div className={styles.infoBlock}>
          <p className={styles.label}>Operating Hours</p>
          <p className={styles.text}>
            <strong>Tue - Thu:</strong> 5:00 PM – 10:00 PM
            <br />
            <strong>Fri - Sat:</strong> 4:30 PM – 11:00 PM
            <br />
            <strong>Sun:</strong> 11:00 AM – 3:00 PM (Brunch)
            <br />
            <em>Closed Mondays</em>
          </p>
        </div>

        <div className={styles.infoBlock}>
          <p className={styles.label}>Direct Contact</p>
          <p className={styles.text}>
            <a href="tel:+15550192834" className={styles.link}>(555) 019-2834</a>
            <br />
            <a href="mailto:reservations@luminadining.com" className={styles.link}>reservations@luminadining.com</a>
          </p>
        </div>
      </div>

      {/* Map Embed Block */}
      <div className={styles.mapContainer}>
        {/* Safely embedding an iframe without requiring a google API key immediately. Points to a general Manhattan district area to fit the aesthetic. */}
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12093.303912182046!2d-74.00416954209633!3d40.732890533519805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25996da603b5f%3A0xa2376fbab6f23e20!2sGreenwich%20Village%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v17000000000!5m2!1sen!2sus"
          className={styles.mapIframe}
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

    </div>
  );
}
