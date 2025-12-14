import { inFruits, inPeople } from "./initials";
export const GlobalFruits = inFruits
export const GlobalPeople = inPeople

export const verify = (name, email) =>{
    for (let i = 0; i<GlobalPeople.length; i++)
            {
                if(GlobalPeople[i].name===name && GlobalPeople[i].email===email){
                    return true
                }
            }
            return false;
}

export const authorize = (username, pin)=> 
    {
        for (let i = 0; i<GlobalPeople.length; i++)
            {
                if(GlobalPeople[i].name===username && GlobalPeople[i].password===pin){
                    return true
                }
            }
            return false;
    }

export function StateChanger(selecteditems) {
    // Assuming GlobalFruits is defined and accessible in this scope
    // e.g., let GlobalFruits = [...]; 
    if(selecteditems.length===0)
        {
            for (let j = 0; j < selecteditems.length; j++) { 
                GlobalFruits[j].checked = false;
            }
        }
    for (let k = 0; k < GlobalFruits.length; k++) {
        // The outer loop iterates through all fruits
        
        for (let j = 0; j < selecteditems.length; j++) { 
            // The inner loop iterates through all selected items
            
            // CORRECTED: The final expression must increment 'j' (j++)
            
            if (selecteditems[j].id === GlobalFruits[k].id) {
                // If a match is found, set 'checked' to true
                GlobalFruits[k].checked = true;
                
                // OPTIMIZATION: If a match is found, you can break the inner loop 
                // and move to the next fruit in the outer loop.
                break; 
            }
            GlobalFruits[k].checked = false;
        }
    }
    
    // Return the updated array
    return GlobalFruits;
}


