
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";


// export function GET(req:NextResponse){
//     const person= {
//         "name": "ling ling",
//         "age": "27",
//         "dob": "28-01-1999"
//     }
//     return NextResponse.json(cookies);
// }

export async function POST(reqeust: NextRequest) {
  try {

    // add refreshToken into cookie (browser)
    // const cookieData = cookies()
    // const cookieName = 'refresh_ishop_token';
    // const cookieValue = responseData?.refreshToken;
    // (await cookieData).set(cookieName, cookieValue)


    const registerData = await reqeust.json();
    console.log(`Register Data:`, registerData);

    // login fo register to server
    const response = await fetch(
      `${process.env.ISHOP_BASE_URL}/users/user-singup?emailverified=true`,
      {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(registerData),
      },
    );

    const responseData = await response.json();
    return NextResponse.json(responseData);
  } catch (error) {
    console.log(error);
  }
}
