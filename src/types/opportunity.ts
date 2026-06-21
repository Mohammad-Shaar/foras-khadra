export interface Opportunity {
  id: string;
  title: string;
  type: "Grant" | "Training" | "Competition";
  location: string;
  country: string;
  deadline: string;
  fundingStatus: "Fully Funded" | "Partially Funded" | "Unfunded";
  image: string;
  organization: string;
}

export type OpportunityType = Opportunity["type"];
export type FundingStatus = Opportunity["fundingStatus"];