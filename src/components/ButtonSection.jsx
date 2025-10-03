

import { useFormStore } from '../store/useFormStore';
import { FaChevronCircleRight, FaChevronCircleLeft, FaReceipt } from 'react-icons/fa';



const ButtonSection = ({ className , isPending }) => {

    const { step, prevStep, nextStep} = useFormStore()
 
   
   
    console.log(step)
  
  return (
    <div className={className}>
      <div className='flex items-center gap-3'>
        <button
          disabled={step === 1}
          onClick={prevStep}
          className="bg-blue-400 px-3 py-1 rounded-l-xl text-white capitalize disabled:opacity-50 flex items-center gap-3"
        >
          <span>
            <FaChevronCircleLeft />
          </span>{" "}
          prev
        </button>

        <button
          disabled={step === 3}
          type="button"
                  onClick={nextStep}
          className="bg-blue-400 px-3 py-1 rounded-r-xl text-white capitalize flex items-center gap-2 disabled:opacity-50"
        >
          next{" "}
          <span>
            <FaChevronCircleRight />
          </span>
        </button>
      </div>
      {step >= 3 && (
        <button
          className='bg-blue-400 rounded-md py-1 px-2 text-white flex items-center gap-1'
          type='submit'
          disabled={isPending}
        >
          {isPending ? <><span className="w-3 h-3 rounded-full border-white border border-b-0 animate-spin"></span> submitting...</> : <>submit <FaReceipt/></>}
        </button>
      )}
    </div>
  );
} 

export default ButtonSection