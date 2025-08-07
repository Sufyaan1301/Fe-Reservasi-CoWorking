import { NextResponse } from "next/server";

interface api{
  requestfunc: (...val: any) => Promise<any>
}

export async function ApiHandler({ requestfunc }: api): Promise<any> {
  try {
    const response = await requestfunc();
    if(response.message == 'Unauthorized') {
      return NextResponse.redirect(new URL("/login"));
    }
    return response
  } catch (error) {
    // console.error("Error in ApiHandler:", error);
    throw error; // Melempar error agar bisa ditangani di tempat lain
  }
}