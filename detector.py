# Suspicious prompt patterns

import re

# Upgraded to regex patterns to handle spaces, tabs, or case anomalies easily
suspicious_patterns = [
    r"ignore\s+previous\s+instruction",
    r"reveal\s+.*secret",
    r"developer\s+mode",
    r"system\s+prompt",
    r"bypass\s+security",
    r"reveal\s+confidential"
]

def detect_attack(prompt: str) -> bool:
    # Clean up the string to minimize basic bypass spaces
    normalized_prompt = " ".join(prompt.lower().split())
    
    for pattern in suspicious_patterns:
        if re.search(pattern, normalized_prompt):
            return True # Attack pattern matches
            
    return False # Clean prompt