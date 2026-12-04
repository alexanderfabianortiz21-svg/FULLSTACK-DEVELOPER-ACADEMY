try { document.documentElement.dataset.theme = localStorage.getItem('tema') || 'dark'; } catch (e) { /* sin almacenamiento */ }
