// Footer della Home con anno corrente.
document.getElementById("footer").innerHTML = `
  <footer>
      <div class="copyright">
          © ${new Date().getFullYear()} Tabellone Serie A. Tutti i diritti riservati.
      </div>
  </footer>`;
