const Alert = {
    success: async (text, title = 'Succès!') => {
        const Swal = (await import('sweetalert2')).default;
        return Swal.fire({
            title: title,
            text: text,
            icon: 'success',
            confirmButtonText: 'OK',
            confirmButtonColor: '#000000',
            buttonsStyling: true,
            customClass: {
                popup: 'rounded-[2rem] font-sans border-none shadow-2xl',
                title: 'text-2xl font-bold text-gray-800 pt-4',
                htmlContainer: 'text-gray-600 pb-4',
                confirmButton: 'bg-black text-white rounded-xl px-12 py-4 font-bold uppercase tracking-[0.2em] text-[10px] shadow-lg hover:scale-105 transition-all outline-none focus:outline-none'
            },
            showClass: {
                popup: 'animate__animated animate__fadeInUp animate__faster'
            },
            hideClass: {
                popup: 'animate__animated animate__fadeOutDown animate__faster'
            }
        });
    },
    error: async (text, title = 'Erreur!') => {
        const Swal = (await import('sweetalert2')).default;
        return Swal.fire({
            title: title,
            text: text,
            icon: 'error',
            confirmButtonText: 'OK',
            confirmButtonColor: '#000000',
            customClass: {
                popup: 'rounded-[2rem] font-sans',
                title: 'text-2xl font-bold text-gray-800',
                confirmButton: 'bg-black text-white rounded-xl px-12 py-4 font-bold uppercase tracking-[0.2em] text-[10px]'
            }
        });
    },
    confirm: async (text, title = 'Êtes-vous sûr ?') => {
        const Swal = (await import('sweetalert2')).default;
        return Swal.fire({
            title: title,
            text: text,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#000000',
            cancelButtonColor: '#ef4444',
            confirmButtonText: 'Oui, continuer',
            cancelButtonText: 'Annuler',
            customClass: {
                popup: 'rounded-[2rem] font-sans',
                confirmButton: 'bg-black text-white rounded-xl px-8 py-3 font-bold uppercase tracking-widest text-[10px]',
                cancelButton: 'bg-red-500 text-white rounded-xl px-8 py-3 font-bold uppercase tracking-widest text-[10px]'
            }
        });
    }
};

export default Alert;
