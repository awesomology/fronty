function Footer() {
    const currentYear = new Date().getFullYear();
    
    return (
        <p>&copy; {currentYear} Gordon's Ledger. All rights reserved.</p>
    );
}

export default Footer