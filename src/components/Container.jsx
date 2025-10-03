
import ButtonSection from './ButtonSection'
import { useFormStore } from '../store/useFormStore';
import {  useMutation} from '@tanstack/react-query';




export const Container = ({ children }) => {
    
    const step = useFormStore((state) => state.step);
    const formData = useFormStore((state) => state.formData);
    const error = useFormStore(state => state.error)

    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'zip'];
    const validate = () => {
        for (let field of requiredFields) {
            if (!formData[field] || !formData[field].trim()) {
                return false
            }
            if (formData.interests.length < 3) {
                return false
            
            
            }
         
            return true;
        }
    }
        const { mutate, isPending, isSuccess, isError } = useMutation({
            mutationFn: async () => {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/posts",
                    {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(formData),
                    }
                );
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                if (!validate()) {
                    throw new Error(' all form must be filled')
                }
                return response.json();
        
            },
       
        });
   
        const handleSubmit = (e) => {
            e.preventDefault();
            // Handle form submission logic here
            if (validate()) {
                mutate();
            }
        
        };
   
   
        return (
            <div className="w-full max-w-xl p-8 space-y-3 rounded-xl bg-gray-200 text-gray-800 overflow-hidden">
                <h2 className="text-lg font-semibold capitalize mb-5">
                    {step === 1
                        ? "personal info"
                        : step === 2
                            ? "contact info"
                            : "what are your interest"}
                </h2>
                {isError && <span className='text-red-600 font-bold'>{error}</span>}
                {isSuccess && <span className='text-green-600 font-bold'>Form submitted successfully!</span>}
                <form onSubmit={handleSubmit}>
                    <div className="space-y-6 mb-5">
                        {children}
                    </div>
         

                    <ButtonSection isPending={isPending} className={"flex items-center gap-2 justify-between"} />
                </form>
            </div>
        )
    }
