// This is an abstraction to support multiple email providers. I personally prefer/use Loops.so,
// but you can use any provider you want here. This abstraction simply allows the provider to be swapped in one place.

import "server-only"

import { env } from "@/env";
import { LoopsClient, type TransactionalVariables } from "loops";

const loops = new LoopsClient(env.LOOPS_API_KEY);

// Generic function to send a transactional email using Loops, replace this with your own email provider if you want to use something else.
export async function sendTransactionalEmail(input: {
  email: string;
  transactionalId: string;
  dataVariables?: TransactionalVariables;
}) {
  const { transactionalId, email, dataVariables } = input;

  const response = await loops.sendTransactionalEmail({
    transactionalId,
    email,
    dataVariables,
  });

  if (!response.success) {
    throw new Error("Failed to send Loops transactional email");
  }
  return response;
}
