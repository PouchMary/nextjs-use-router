import { NextRequest, NextResponse } from "next/server";

export async function POST(reqeust: NextRequest) {
  try {
    const LoginData = await reqeust.json();
    console.log(`Register Data:`, LoginData);

    // login 
    const response = await fetch(
      `${process.env.ISHOP_BASE_URL}/users/user-singup?emailverified=true`,
      {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(LoginData),
      },
    );

    const responseData = await response.json();
    return NextResponse.json(responseData);
  } catch (error) {
    console.log(error);
  }
}
