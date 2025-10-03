
import { create } from 'zustand';


export const useFormStore = create((set) => ({
    formData: { firstName: '', lastName: '', email: '', phone: '', interests: [], address: '', zip: ''},
    
    updateFormData: (newData) => set((state) => ({ formData: { ...state.formData, ...newData } })),
    step: 1,
    error: '',
    setError: (error) => set(() => ({ error })),

    nextStep: () => set((state) => ({ step: state.step + 1 })),
    prevStep: () => set((state) => ({ step: state.step - 1 })),

}));