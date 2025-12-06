"use client";
import { useState } from "react";

export default function Calculator() {
    const [value, setValue] = useState("");

    const scientificActions = {
        "e": Math.E,
        "μ": 1.256,
        "√": (v) => Math.sqrt(Number(v)),
    };

    const handleClick = (val) => {
        if (val === "C") return setValue("");
        if (val === "Ac") return setValue("");

        if (val === "=") {
            try {
                const result = eval(value);
                setValue(result.toString());
            } catch {
                setValue("Error");
            }
            return;
        }

        if (scientificActions[val]) {
            if (typeof scientificActions[val] === "function") {
                const result = scientificActions[val](value);
                setValue(result.toString());
            } else {
                setValue(value + scientificActions[val]);
            }
            return;
        }

        setValue(value + val);
    };

    const buttons = [
        "e", "μ", "sin", "√",
        "Ac", "(", ")", "/",
        "7", "8", "9", "*",
        "4", "5", "6", "-",
        "1", "2", "3", "+",
        "0", ".", "C", "=",
    ];

    return (
        <div className="
      w-[330px] 
      p-6 
      rounded-3xl 
      backdrop-blur-2xl 
      bg-white/30 
      dark:bg-black/40 
      shadow-2xl 
      border border-white/20 
      dark:border-white/10
    ">

            <div className="mb-4 overflow-hidden">
                <p className="text-gray-600 dark:text-gray-300 text-right text-lg break-all">
                    {value}
                </p>

                <p
                    className="
      text-right font-bold text-black dark:text-white 
      break-all max-w-full
      text-3xl
      sm:text-4xl
      md:text-5xl
      leading-tight
    "
                    style={{
                        fontSize:
                            value.length > 12
                                ? "1.5rem"
                                : value.length > 8
                                    ? "2rem"
                                    : "2.5rem",
                    }}
                >
                    = {value ? value : "0"}
                </p>
            </div>



            <div className="grid grid-cols-4 gap-3">
                {buttons.map((btn, i) => (
                    <button
                        key={i}
                        onClick={() => handleClick(btn)}
                        className={`
              py-4 rounded-2xl text-xl font-semibold
              backdrop-blur-xl
              bg-white/40 dark:bg-gray-800/60
              text-black dark:text-white
              border border-white/20 dark:border-white/10
              shadow-md hover:scale-105 transition
              ${btn === "=" ? "bg-blue-500 text-white dark:bg-blue-600" : ""}
            `}
                    >
                        {btn}
                    </button>
                ))}
            </div>
        </div>
    );
}
