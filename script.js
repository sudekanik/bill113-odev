function navigate(sectionId) {
    // Tüm bölümleri gizle
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // İstenen bölümü göster
    const activeSection = document.getElementById(sectionId);
    activeSection.classList.add('active');
}
