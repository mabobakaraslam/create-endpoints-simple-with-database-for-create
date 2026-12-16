//File: hello-world/route.ts located in app/api/

import { NextResponse } from "next/server";

export async function GET() {
    const response = {
        status: "ok",                    // String
        message: "Data fetched successfully", // String
        totalRecords: 3,                 // Number
        isActive: true,                  // Boolean
        price: 150.50,                   // Number
        categories: [                    // Array
            "Electronics",
            "Clothing",
            "Food"
        ],
        user: {                          // Object
            id: 1,
            name: "Usama",
            email: "usama@example.com"
        },
        students: [                      // Array of objects
            { id: 1, name: "Ali", marks: 85 },
            { id: 2, name: "Ahmed", marks: 90 }
        ],
        extraData: null                  // Null
    };
    return NextResponse.json(response);
}