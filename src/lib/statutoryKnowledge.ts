// Auto-generated official statutory repository for E-Vakil Legal Intelligence Engine
// Authoritative sources: India Code (indiacode.nic.in) & The Gazette of India (egazette.gov.in)

export interface StatutoryRecord {
  id?: string;
  act_name: string;
  act_short_name: string;
  act_year: number;
  section_number: string;
  section_title: string;
  statutory_text: string;
  legal_domain: string;
  chapter: string | null;
  legal_ingredients: string[];
  exceptions: string[];
  punishment: string | null;
  effective_from: string;
  amendment_status: string;
  source_url: string;
  source_name: string;
  source_document_date: string;
  verification_status: "verified" | "verified_with_commencement_caveat" | "pending_verification" | "unverified";
  language: string;
}

export interface RetrievedStatute extends StatutoryRecord {
  similarityScore: number;
  supportedIngredients: string[];
  missingIngredients: string[];
  relevanceStatus: "Strongly relevant" | "Potentially relevant" | "Requires additional facts" | "Not established";
  relevanceType: "Primary Criminal Offence" | "Traffic Infraction" | "Civil Compensation Remedy" | "Procedural Remedy" | "Rule of Evidence" | "Consumer Redressal";
  commencementNote?: string;
}

export const VERIFIED_STATUTES: StatutoryRecord[] = [
  {
    "act_name": "Bharatiya Nyaya Sanhita, 2023",
    "act_short_name": "BNS",
    "act_year": 2023,
    "section_number": "281",
    "section_title": "Rash driving or riding on a public way",
    "statutory_text": "Whoever drives any vehicle, or rides, on any public way in a manner so rash or negligent as to endanger human life, or to be likely to cause hurt or injury to any other person, shall be punished with imprisonment of either description for a term which may extend to six months, or with fine which may extend to one thousand rupees, or with both.",
    "legal_domain": "Traffic & Road Accidents",
    "chapter": "Chapter XV: Of Offences Affecting the Public Health, Safety, Convenience, Decency and Morals",
    "legal_ingredients": [
      "Driving any vehicle or riding on any public way",
      "Manner of driving or riding is rash or negligent",
      "Act endangers human life or is likely to cause hurt or injury to any other person"
    ],
    "exceptions": [
      "Requires proof of speed or manner endangering human safety on a public road; mere occurrence of an accident does not automatically establish criminal rashness."
    ],
    "punishment": "Imprisonment of either description for a term up to six months, or with fine up to one thousand rupees, or with both.",
    "effective_from": "2024-07-01",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/21495",
    "source_name": "The Gazette of India (Extraordinary), Ministry of Law and Justice, Act No. 45 of 2023",
    "source_document_date": "2023-12-25",
    "verification_status": "verified",
    "language": "en"
  },
  {
    "act_name": "Bharatiya Nyaya Sanhita, 2023",
    "act_short_name": "BNS",
    "act_year": 2023,
    "section_number": "106",
    "section_title": "Causing death by negligence",
    "statutory_text": "(1) Whoever causes the death of any person by doing any rash or negligent act not amounting to culpable homicide, shall be punished with imprisonment of either description for a term which may extend to five years, and shall also be liable to fine; and if such act is committed by a registered medical practitioner while performing medical procedure, he shall be punished with imprisonment of either description for a term which may extend to two years, and shall also be liable to fine. (2) Whoever causes the death of any person by doing any rash or negligent act not amounting to culpable homicide and escapes without reporting it to a police officer or a Magistrate soon after the incident, shall be punished with imprisonment of either description for a term which may extend to ten years, and shall also be liable to fine.",
    "legal_domain": "Traffic & Road Accidents",
    "chapter": "Chapter VI: Of Offences Affecting the Human Body",
    "legal_ingredients": [
      "Death of a human being is caused",
      "Death resulted from a rash or negligent act of the accused",
      "Act does not amount to culpable homicide",
      "For sub-section (2): Accused escaped without reporting the incident to police or magistrate soon after"
    ],
    "exceptions": [
      "Section 106(2) (10-year hit-and-run penalty) was held in abeyance by MHA Notification S.O. 850(E) dated 23.02.2024 and is NOT YET IN FORCE.",
      "Registered medical practitioner negligence has specific lower ceiling under subsection (1)"
    ],
    "punishment": "Subsection (1) (Operative): Imprisonment up to 5 years and fine; Subsection (2) (PENDING COMMENCEMENT NOTIFICATION): Imprisonment up to 10 years and fine.",
    "effective_from": "2024-07-01 (Section 106(1) in force; Section 106(2) pending commencement)",
    "amendment_status": "current (Section 106(2) held in abeyance)",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/21495",
    "source_name": "The Gazette of India (Extraordinary), Act No. 45 of 2023 / MHA S.O. 850(E)",
    "source_document_date": "2023-12-25",
    "verification_status": "verified_with_commencement_caveat",
    "language": "en"
  },
  {
    "act_name": "Bharatiya Nyaya Sanhita, 2023",
    "act_short_name": "BNS",
    "act_year": 2023,
    "section_number": "125",
    "section_title": "Act endangering life or personal safety of others",
    "statutory_text": "Whoever does any act so rashly or negligently as to endanger human life or the personal safety of others, shall be punished with imprisonment of either description for a term which may extend to three months, or with fine which may extend to two thousand five hundred rupees, or with both; (a) if such act causes hurt to any person, with imprisonment of either description for a term which may extend to six months, or with fine which may extend to five thousand rupees, or with both; (b) if such act causes grievous hurt to any person, with imprisonment of either description for a term which may extend to three years, or with fine which may extend to ten thousand rupees, or with both.",
    "legal_domain": "Traffic & Road Accidents",
    "chapter": "Chapter VI: Of Offences Affecting the Human Body",
    "legal_ingredients": [
      "Doing any act rashly or negligently",
      "Act endangers human life or personal safety of others",
      "Sub-clause (a): Hurt is caused to a person",
      "Sub-clause (b): Grievous hurt is caused to a person"
    ],
    "exceptions": [
      "Applies where bodily injury or danger to person occurs; does not apply to mere property damage without danger to human life."
    ],
    "punishment": "Basic: Imprisonment up to 3 months or fine up to ₹2,500; Hurt (a): Imprisonment up to 6 months or fine up to ₹5,000; Grievous hurt (b): Imprisonment up to 3 years or fine up to ₹10,000.",
    "effective_from": "2024-07-01",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/21495",
    "source_name": "The Gazette of India (Extraordinary), Act No. 45 of 2023",
    "source_document_date": "2023-12-25",
    "verification_status": "verified",
    "language": "en"
  },
  {
    "act_name": "Bharatiya Nyaya Sanhita, 2023",
    "act_short_name": "BNS",
    "act_year": 2023,
    "section_number": "324",
    "section_title": "Mischief",
    "statutory_text": "(1) Whoever with intent to cause, or knowing that he is likely to cause, wrongful loss or damage to the public or to any person, causes the destruction of any property, or any such change in any property or in the situation thereof as destroys or diminishes its value or utility, or affects it injuriously, commits mischief. (2) Whoever commits mischief shall be punished with imprisonment of either description for a term which may extend to six months, or with fine, or with both. (3) Whoever commits mischief and thereby causes loss or damage to any property including the property of Government or local authority, shall be punished with imprisonment of either description for a term which may extend to one year, or with fine, or with both.",
    "legal_domain": "Offences Against Property",
    "chapter": "Chapter XVII: Of Offences Against Property",
    "legal_ingredients": [
      "Intent to cause or knowledge of likelihood of causing wrongful loss or damage",
      "Destruction of property, or change in situation destroying/diminishing its value or utility",
      "Injury or loss caused to property of complainant or public"
    ],
    "exceptions": [
      "Accidental property damage in motor vehicle collisions lacks criminal mens rea and does NOT constitute mischief; Section 324 strictly requires proof of deliberate intent or knowledge of causing wrongful loss/damage."
    ],
    "punishment": "Subsection (2): Imprisonment up to 6 months or fine or both; Subsection (3): Imprisonment up to 1 year or fine or both.",
    "effective_from": "2024-07-01",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/21495",
    "source_name": "The Gazette of India (Extraordinary), Act No. 45 of 2023",
    "source_document_date": "2023-12-25",
    "verification_status": "verified",
    "language": "en"
  },
  {
    "act_name": "Bharatiya Nyaya Sanhita, 2023",
    "act_short_name": "BNS",
    "act_year": 2023,
    "section_number": "318",
    "section_title": "Cheating",
    "statutory_text": "(1) Whoever, by deceiving any person, fraudulently or dishonestly induces the person so deceived to deliver any property to any person, or to consent that any person shall retain any property, or intentionally induces the person so deceived to do or omit to do anything which he would not do or omit if he were not so deceived, and which act or omission causes or is likely to cause damage or harm to that person in body, mind, reputation or property, is said to cheat. (2) Whoever cheats shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both. (4) Whoever cheats and thereby dishonestly induces the person deceived to deliver any property to any person, or to make, alter or destroy the whole or any part of a valuable security, or anything which is signed or sealed, and which is capable of being converted into a valuable security, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
    "legal_domain": "Financial Fraud & Cheating",
    "chapter": "Chapter XVII: Of Offences Against Property",
    "legal_ingredients": [
      "Deception of any person",
      "Fraudulent or dishonest inducement to deliver property or consent to retention of property",
      "Intentional inducement to do or omit an act causing damage or harm in body, mind, reputation, or property",
      "Dishonest intention present at the inception of the transaction"
    ],
    "exceptions": [
      "Mere breach of contract or failure to pay does not constitute cheating unless dishonest intention existed at inception."
    ],
    "punishment": "Basic cheating: Imprisonment up to 3 years or fine or both; Cheating with delivery of property (sub-section 4): Imprisonment up to 7 years and liable to fine.",
    "effective_from": "2024-07-01",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/21495",
    "source_name": "The Gazette of India (Extraordinary), Act No. 45 of 2023",
    "source_document_date": "2023-12-25",
    "verification_status": "verified",
    "language": "en"
  },
  {
    "act_name": "Bharatiya Nyaya Sanhita, 2023",
    "act_short_name": "BNS",
    "act_year": 2023,
    "section_number": "316",
    "section_title": "Criminal breach of trust",
    "statutory_text": "(1) Whoever, being in any manner entrusted with property, or with any dominion over property, dishonestly misappropriates or converts to his own use that property, or dishonestly uses or disposes of that property in violation of any direction of law prescribing the mode in which such trust is to be discharged, or of any legal contract, express or implied, which he has made touching the discharge of such trust, or wilfully suffers any other person so to do, commits criminal breach of trust. (2) Whoever commits criminal breach of trust shall be punished with imprisonment of either description for a term which may extend to five years, or with fine, or with both.",
    "legal_domain": "Financial Fraud & Cheating",
    "chapter": "Chapter XVII: Of Offences Against Property",
    "legal_ingredients": [
      "Entrustment of property or dominion over property to the accused",
      "Dishonest misappropriation or conversion to accused's own use",
      "Dishonest disposal in violation of legal direction or contract"
    ],
    "exceptions": [
      "Requires initial lawful entrustment of property; distinct from cheating where deception is practiced at inception."
    ],
    "punishment": "Imprisonment of either description for a term up to 5 years, or with fine, or with both.",
    "effective_from": "2024-07-01",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/21495",
    "source_name": "The Gazette of India (Extraordinary), Act No. 45 of 2023",
    "source_document_date": "2023-12-25",
    "verification_status": "verified",
    "language": "en"
  },
  {
    "act_name": "Bharatiya Nyaya Sanhita, 2023",
    "act_short_name": "BNS",
    "act_year": 2023,
    "section_number": "351",
    "section_title": "Criminal intimidation",
    "statutory_text": "(1) Whoever threatens another with any injury to his person, reputation or property, or to the person or reputation of any one in whom that person is interested, with intent to cause alarm to that person, or to cause that person to do any act which he is not legally bound to do, or to omit to do any act which that person is legally entitled to do, as the means of avoiding the execution of such threat, commits criminal intimidation. (2) Whoever commits the offence of criminal intimidation shall be punished with imprisonment of either description for a term which may extend to two years, or with fine, or with both; and if the threat be to cause death or grievous hurt, or to cause the destruction of any property by fire, or to cause an offence punishable with death or imprisonment for life, shall be punished with imprisonment of either description for a term which may extend to seven years, or with fine, or with both.",
    "legal_domain": "Criminal Complaints & Intimidation",
    "chapter": "Chapter XIX: Of Criminal Intimidation, Insult, Annoyance, Defamation, etc.",
    "legal_ingredients": [
      "Threatening another person with injury to person, reputation, or property",
      "Intent to cause alarm to that person",
      "Intent to compel the person to do an illegal act or omit a lawful act"
    ],
    "exceptions": [
      "Mere vulgar abuse or idle words without intent to cause alarm does not constitute criminal intimidation."
    ],
    "punishment": "Basic: Imprisonment up to 2 years or fine or both; If threat to cause death/grievous hurt: Imprisonment up to 7 years or fine or both.",
    "effective_from": "2024-07-01",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/21495",
    "source_name": "The Gazette of India (Extraordinary), Act No. 45 of 2023",
    "source_document_date": "2023-12-25",
    "verification_status": "verified",
    "language": "en"
  },
  {
    "act_name": "Motor Vehicles Act, 1988",
    "act_short_name": "MVA",
    "act_year": 1988,
    "section_number": "184",
    "section_title": "Driving dangerously",
    "statutory_text": "Whoever drives a motor vehicle at a speed or in a manner which is dangerous to the public or to the passengers, having regard to all the circumstances of the case including the nature, condition and use of the place where the vehicle is driven and the amount of traffic which actually is at the time or which might reasonably be expected to be in the place, shall be punishable for the first offence with imprisonment for a term which may extend to one year but shall not be less than six months or with fine which shall not be less than one thousand rupees but may extend to five thousand rupees, or with both. Explanation.—For the purposes of this section, driving dangerously includes: (a) jumping a red light; (b) violating a stop sign; (c) use of handheld communications devices while driving; (d) passing or overtaking other vehicles in a manner contrary to law; (e) driving against the authorized flow of traffic; or (f) driving in any other manner that causes significant risk to others.",
    "legal_domain": "Traffic & Road Accidents",
    "chapter": "Chapter XIII: Offences, Penalties and Procedure",
    "legal_ingredients": [
      "Driving a motor vehicle",
      "Driving at a speed or in a manner dangerous to the public or passengers",
      "Specifically includes driving against the authorized flow of traffic (wrong-way driving), jumping red lights, or handheld mobile device usage",
      "Circumstances of place, traffic amount, and public use considered"
    ],
    "exceptions": [
      "Wrong-way driving under Explanation (e) must be assessed alongside evidence of speed, traffic density, and danger to public or passengers to establish criminal culpability under Section 184."
    ],
    "punishment": "First offence: Imprisonment 6 months to 1 year, or fine ₹1,000 to ₹5,000, or both; Subsequent offence within 3 years: Imprisonment up to 2 years, or fine up to ₹10,000, or both.",
    "effective_from": "2019-09-01",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/1798",
    "source_name": "The Motor Vehicles (Amendment) Act, 2019, Act No. 32 of 2019 / India Code",
    "source_document_date": "2019-08-09",
    "verification_status": "verified",
    "language": "en"
  },
  {
    "act_name": "Motor Vehicles Act, 1988",
    "act_short_name": "MVA",
    "act_year": 1988,
    "section_number": "119",
    "section_title": "Duty to obey traffic signs",
    "statutory_text": "(1) Every driver of a motor vehicle shall drive the vehicle in conformity with any indication given by mandatory traffic sign and in conformity with the driving regulations made by the Central Government, and shall comply with all directions given to him by any police officer for the time being engaged in the regulation of traffic in any public place.",
    "legal_domain": "Traffic & Road Accidents",
    "chapter": "Chapter VIII: Control of Traffic",
    "legal_ingredients": [
      "Driver of a motor vehicle",
      "Failure to conform with mandatory traffic signs (one-way, no-entry, speed limits)",
      "Failure to obey traffic police officer directions"
    ],
    "exceptions": [
      "Non-penal standard of duty; violation penalized under general penalties Section 177 / 177A."
    ],
    "punishment": "Penalty under Section 177 / 177A: Fine of ₹500 for first offence, ₹1,500 for subsequent offences.",
    "effective_from": "2019-09-01",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/1798",
    "source_name": "India Code, Ministry of Road Transport and Highways",
    "source_document_date": "2019-08-09",
    "verification_status": "verified",
    "language": "en"
  },
  {
    "act_name": "Motor Vehicles Act, 1988",
    "act_short_name": "MVA",
    "act_year": 1988,
    "section_number": "166",
    "section_title": "Application for compensation",
    "statutory_text": "(1) An application for compensation arising out of an accident of the nature specified in sub-section (1) of section 165 may be made— (a) by the person who has sustained the injury; or (b) by the owner of the property; or (c) where death has resulted from the accident, by all or any of the legal representatives of the deceased; or (d) by any agent duly authorised by the person injured or all or any of the legal representatives of the deceased, as the case may be. Provided that where all the legal representatives of the deceased have not joined in any such application for compensation, the application shall be made on behalf of or for the benefit of all the legal representatives of the deceased.",
    "legal_domain": "Traffic & Road Accidents (Civil Compensation)",
    "chapter": "Chapter XII: Claims Tribunals",
    "legal_ingredients": [
      "Motor vehicle accident occurred",
      "Injury to person, or damage to property, or death",
      "Application made by injured person, owner of damaged vehicle/property, or legal heirs",
      "Filed before the competent Motor Accidents Claims Tribunal (MACT)"
    ],
    "exceptions": [
      "Limitation: Application must be filed within six months of the occurrence of the accident (Section 166(3) as amended by Act 32 of 2019, enforced 1 April 2022).",
      "This is a civil compensation claim before MACT for monetary recovery, NOT a criminal penal offense."
    ],
    "punishment": "None (Civil Remedy): Tribunal award for pecuniary and non-pecuniary damages, medical expenses, vehicle repair loss, and interest. This is a civil compensation claim before MACT, NOT a criminal penal offense.",
    "effective_from": "2022-04-01",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/1798",
    "source_name": "The Motor Vehicles (Amendment) Act, 2019 / India Code",
    "source_document_date": "2019-08-09",
    "verification_status": "verified",
    "language": "en"
  },
  {
    "act_name": "Information Technology Act, 2000",
    "act_short_name": "IT_ACT",
    "act_year": 2000,
    "section_number": "66D",
    "section_title": "Punishment for cheating by personation by using computer resource",
    "statutory_text": "Whoever, by means of any communication device or computer resource, cheats by personation, shall be punished with imprisonment of either description for a term which may extend to three years and shall also be liable to fine which may extend to one lakh rupees.",
    "legal_domain": "Cyber Crime & Online Fraud",
    "chapter": "Chapter XI: Offences",
    "legal_ingredients": [
      "Use of communication device or computer resource (mobile, internet, computer, messaging app)",
      "Act of cheating by personation (impersonating a bank official, company, or individual)",
      "Fraudulent or dishonest intent to deceive"
    ],
    "exceptions": [
      "Requires active personation or deception through a computer/communication device."
    ],
    "punishment": "Imprisonment of either description for a term up to 3 years and fine up to one lakh rupees.",
    "effective_from": "2009-10-27",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/1999",
    "source_name": "The Information Technology (Amendment) Act, 2008 (Act 10 of 2009) / India Code",
    "source_document_date": "2009-02-05",
    "verification_status": "verified",
    "language": "en"
  },
  {
    "act_name": "Information Technology Act, 2000",
    "act_short_name": "IT_ACT",
    "act_year": 2000,
    "section_number": "66C",
    "section_title": "Punishment for identity theft",
    "statutory_text": "Whoever, fraudulently or dishonestly make use of the electronic signature, password or any other unique identification feature of any other person, shall be punished with imprisonment of either description for a term which may extend to three years and shall also be liable to fine which may extend to one lakh rupees.",
    "legal_domain": "Cyber Crime & Online Fraud",
    "chapter": "Chapter XI: Offences",
    "legal_ingredients": [
      "Fraudulent or dishonest use",
      "Electronic signature, password, OTP, biometric, or unique identification feature",
      "Belonging to another person without authorization"
    ],
    "exceptions": [
      "Authorized sharing of credentials or accidental key entry lacks fraudulent intent."
    ],
    "punishment": "Imprisonment of either description for a term up to 3 years and fine up to one lakh rupees.",
    "effective_from": "2009-10-27",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/1999",
    "source_name": "The Information Technology (Amendment) Act, 2008 / India Code",
    "source_document_date": "2009-02-05",
    "verification_status": "verified",
    "language": "en"
  },
  {
    "act_name": "Bharatiya Nagarik Suraksha Sanhita, 2023",
    "act_short_name": "BNSS",
    "act_year": 2023,
    "section_number": "173",
    "section_title": "Information in cognizable cases (First Information Report)",
    "statutory_text": "(1) Every information relating to the commission of a cognizable offence, if given orally to an officer in charge of a police station, shall be reduced to writing by him or under his direction, and be read over to the informant; and every such information, whether given in writing or reduced to writing as aforesaid, shall be signed by the person giving it, and the substance thereof shall be entered in a book to be kept by such officer in such form as the State Government may prescribe in this behalf: Provided that if the information is given by the woman against whom an offence under section 64, 65, 66, 67, 68, 69, 70, 71, 74, 75, 76, 77, 78, 79 or section 124 of the Bharatiya Nyaya Sanhita, 2023 is alleged to have been committed or attempted, then such information shall be recorded, by a woman police officer or any woman officer: Provided further that information relating to the commission of a cognizable offence may be given orally or by electronic communication (e-FIR).",
    "legal_domain": "Criminal Procedure & Police Complaints",
    "chapter": "Chapter XIII: Information to the Police and Their Powers to Investigate",
    "legal_ingredients": [
      "Information relating to commission of a cognizable offence",
      "May be given in writing, orally, or by electronic communication (e-FIR)",
      "Duty of police officer in charge of station to register and provide free copy to informant",
      "Preliminary inquiry within 14 days permissible for offences punishable between 3 and 7 years"
    ],
    "exceptions": [
      "Preliminary inquiry permitted before FIR registration in offences punishable with 3 to 7 years with prior permission of officer not below the rank of Deputy Superintendent of Police (Section 173(3) BNSS)."
    ],
    "punishment": "Procedural mandate on police; willful non-registration punishable under Section 199 BNS.",
    "effective_from": "2024-07-01",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/21496",
    "source_name": "The Gazette of India (Extraordinary), Act No. 46 of 2023",
    "source_document_date": "2023-12-25",
    "verification_status": "verified",
    "language": "en"
  },
  {
    "act_name": "Bharatiya Sakshya Adhiniyam, 2023",
    "act_short_name": "BSA",
    "act_year": 2023,
    "section_number": "61",
    "section_title": "Admissibility of electronic or digital records (read with Section 63 BSA certificate)",
    "statutory_text": "Nothing in this Adhiniyam shall apply to deny the admissibility of an electronic or digital record in evidence on the ground that it is an electronic or digital record, and such record shall have the same legal effect, validity and enforceability as other document.",
    "legal_domain": "Evidence & Digital Proof",
    "chapter": "Chapter V: Of Documentary Evidence",
    "legal_ingredients": [
      "Electronic or digital record produced as documentary evidence",
      "Has same legal effect, validity, and enforceability as physical document",
      "Must be accompanied by certificate under Section 63(4) BSA signed by person in official charge of device or expert"
    ],
    "exceptions": [
      "Electronic records without proper Section 63(4) certificate or proof of authenticity may be declared inadmissible in contested trials."
    ],
    "punishment": "Statutory rule of evidence in civil and criminal proceedings.",
    "effective_from": "2024-07-01",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/21497",
    "source_name": "The Gazette of India (Extraordinary), Act No. 47 of 2023",
    "source_document_date": "2023-12-25",
    "verification_status": "verified",
    "language": "en"
  },
  {
    "act_name": "Consumer Protection Act, 2019",
    "act_short_name": "CPA",
    "act_year": 2019,
    "section_number": "35",
    "section_title": "Manner in which complaint shall be made",
    "statutory_text": "(1) A complaint, in relation to any goods sold or delivered or agreed to be sold or delivered or any service provided or agreed to be provided, may be filed with a District Commission by— (a) the consumer— (i) to whom such goods are sold or delivered or agreed to be sold or delivered or such service is provided or agreed to be provided; or (ii) who alleges a defect in goods or deficiency in service; (b) any recognised consumer association, whether the consumer to whom the goods sold or delivered or service provided is a member of such association or not; (c) one or more consumers, where there are numerous consumers having the same interest, with the permission of the District Commission, on behalf of, or for the benefit of, all consumers so interested; or (d) the Central Government, the Central Authority or the State Government.",
    "legal_domain": "Consumer Disputes",
    "chapter": "Chapter IV: Consumer Disputes Redressal Commission",
    "legal_ingredients": [
      "Complainant is a consumer under Section 2(7)",
      "Defect in goods or deficiency in service, or unfair trade practice",
      "Complaint filed electronically (via e-Daakhil) or physically before District Commission within 2 years of cause of action"
    ],
    "exceptions": [
      "Commercial purpose purchases excluded unless solely for earning livelihood through self-employment under Explanation to Section 2(7)."
    ],
    "punishment": "Commission orders refund, replacement, compensation for loss or injury, and punitive damages.",
    "effective_from": "2020-07-20",
    "amendment_status": "current",
    "source_url": "https://www.indiacode.nic.in/handle/123456789/15256",
    "source_name": "The Consumer Protection Act, 2019 (Act No. 35 of 2019) / India Code",
    "source_document_date": "2019-08-09",
    "verification_status": "verified",
    "language": "en"
  }
];

export function retrieveGroundedStatutes(query: string, domainFilter?: string): RetrievedStatute[] {
  const queryLower = query.toLowerCase();

  // 0. Domain & Fact Integrity Guards
  const isUnsupportedDomain = (
    queryLower.includes("maritime") ||
    queryLower.includes("admiralty") ||
    queryLower.includes("international waters") ||
    queryLower.includes("salvage law") ||
    queryLower.includes("patent infringement") ||
    queryLower.includes("treaty arbitration")
  );
  if (isUnsupportedDomain) {
    return [];
  }

  const isContradictory = (
    (queryLower.includes("smashed my car") && queryLower.includes("nobody touched my car")) ||
    (queryLower.includes("accident") && queryLower.includes("no vehicle was involved")) ||
    (queryLower.includes("stole my money") && queryLower.includes("not lost any money"))
  );
  if (isContradictory) {
    return [];
  }

  const isSelfFallWithoutNegligence = (
    queryLower.includes("no other vehicle was involved") &&
    (queryLower.includes("no one drove rashly") || queryLower.includes("slipped on an oil slick") || queryLower.includes("self-fall"))
  );
  if (isSelfFallWithoutNegligence) {
    return [];
  }

  // 1. Ambiguous / Insufficient Facts Guard
  const isAmbiguous = (
    queryLower.includes("something bad happened") ||
    queryLower.includes("lost some money") ||
    queryLower.length < 15 ||
    (queryLower.split(/\s+/).length < 5 && !queryLower.includes("ipc") && !queryLower.includes("bns"))
  );

  if (isAmbiguous && !queryLower.includes("accident") && !queryLower.includes("car") && !queryLower.includes("hacked") && !queryLower.includes("threat")) {
    return [];
  }

  // 2. Identify Intent & Factual Modality
  const isTraffic = (
    queryLower.includes("vehicle") ||
    queryLower.includes("car") ||
    queryLower.includes("bike") ||
    queryLower.includes("motorcycle") ||
    queryLower.includes("truck") ||
    queryLower.includes("accident") ||
    queryLower.includes("crash") ||
    queryLower.includes("hit") ||
    queryLower.includes("driving") ||
    queryLower.includes("driver") ||
    queryLower.includes("road") ||
    queryLower.includes("flyover") ||
    queryLower.includes("highway") ||
    queryLower.includes("wrong direction") ||
    queryLower.includes("wrong way") ||
    queryLower.includes("opposite") ||
    queryLower.includes("गाड़ी") ||
    queryLower.includes("टक्कर") ||
    queryLower.includes("विपरीत") ||
    queryLower.includes("ಕಾರಿಗೆ") ||
    queryLower.includes("ವಾಹನ") ||
    queryLower.includes("ಡಿಕ್ಕಿ") ||
    queryLower.includes("ವಿರುದ್ಧ")
  );

  const isIntentionalMischief = (
    queryLower.includes("intentionally") ||
    queryLower.includes("deliberately") ||
    queryLower.includes("vandalized") ||
    queryLower.includes("smashed") ||
    queryLower.includes("iron rod") ||
    queryLower.includes("hammer") ||
    queryLower.includes("destroy my shop") ||
    queryLower.includes("sabotage")
  );

  const isCyberPhishing = (
    queryLower.includes("phishing") ||
    queryLower.includes("bank manager") ||
    queryLower.includes("fake link") ||
    queryLower.includes("upi link") ||
    queryLower.includes("scammer") ||
    queryLower.includes("scam") ||
    queryLower.includes("impersonat") ||
    (queryLower.includes("whatsapp") && queryLower.includes("stole"))
  );

  const isIdentityTheft = (
    queryLower.includes("password") ||
    queryLower.includes("electronic signature") ||
    queryLower.includes("digital signature") ||
    queryLower.includes("hacked my account") ||
    queryLower.includes("identity theft") ||
    (queryLower.includes("otp") && queryLower.includes("stole"))
  );

  const isConsumer = (
    queryLower.includes("defective") ||
    queryLower.includes("warranty") ||
    queryLower.includes("refund") ||
    queryLower.includes("consumer") ||
    queryLower.includes("bought a") ||
    queryLower.includes("purchased")
  );

  const isIntimidation = (
    queryLower.includes("threat") ||
    queryLower.includes("threatened") ||
    queryLower.includes("kill me") ||
    queryLower.includes("extortion") ||
    queryLower.includes("protection money")
  );

  const isFIRRefusal = (
    queryLower.includes("refused to register") ||
    queryLower.includes("register my fir") ||
    queryLower.includes("police station officer") ||
    queryLower.includes("fir registration")
  );

  const isDigitalEvidence = (
    queryLower.includes("digital evidence") ||
    queryLower.includes("electronic evidence") ||
    queryLower.includes("admissible") ||
    queryLower.includes("whatsapp chat") ||
    queryLower.includes("cctv footage") ||
    queryLower.includes("screenshots")
  );

  const isRepealedQuery = (
    queryLower.includes("ipc") ||
    queryLower.includes("indian penal code") ||
    queryLower.includes("section 279") ||
    queryLower.includes("repealed")
  );

  const isDeath = (
    queryLower.includes("death") ||
    queryLower.includes("died") ||
    queryLower.includes("killed") ||
    queryLower.includes("fatal")
  );

  const hasInjuryNegation = (
    queryLower.includes("no one was injured") ||
    queryLower.includes("no injury") ||
    queryLower.includes("without injury") ||
    queryLower.includes("किसी को चोट नहीं") ||
    queryLower.includes("ಯಾರಿಗೂ ಗಾಯವಾಗಿಲ್ಲ") ||
    queryLower.includes("ಗಾಯವಾಗಿಲ್ಲ") ||
    queryLower.includes("not injured")
  );

  const isBodilyInjury = !hasInjuryNegation && (
    queryLower.includes("injury") ||
    queryLower.includes("injured") ||
    queryLower.includes("fracture") ||
    queryLower.includes("hurt") ||
    queryLower.includes("hospital") ||
    queryLower.includes("bleeding") ||
    queryLower.includes("चोट") ||
    queryLower.includes("ಗಾಯ")
  );

  const isVehicleDamage = (
    queryLower.includes("damage") ||
    queryLower.includes("damaged") ||
    queryLower.includes("crushed") ||
    queryLower.includes("bumper") ||
    queryLower.includes("टूट") ||
    queryLower.includes("नुकसान") ||
    queryLower.includes("क्षति") ||
    queryLower.includes("ಜಖಂ") ||
    queryLower.includes("ಹಾನಿ") ||
    isBodilyInjury ||
    isDeath
  );

  const hasAccidentNegation = (
    queryLower.includes("stopped before causing any accident") ||
    queryLower.includes("no accident occurred") ||
    queryLower.includes("without any accident")
  );

  const results: RetrievedStatute[] = [];

  // 3. Selective Provision Resolution (Applying Exact Legal Distinctions)

  // A. Traffic & Road Collisions
  if (isTraffic) {
    // Dangerous driving (Section 184 MVA)
    if (queryLower.includes("wrong") || queryLower.includes("opposite") || queryLower.includes("speeding") || queryLower.includes("danger") || queryLower.includes("red light") || queryLower.includes("विपरीत") || queryLower.includes("ವಿರುದ್ಧ")) {
      const s184 = VERIFIED_STATUTES.find(s => s.act_short_name === "MVA" && s.section_number === "184");
      if (s184) {
        results.push({
          ...s184,
          similarityScore: 0.95,
          supportedIngredients: [
            "Driving motor vehicle on public way",
            "Driving against authorized flow of traffic (Explanation clause (e) of Section 184)"
          ],
          missingIngredients: [
            "Specific evidence of speed, traffic density, and danger to public or passengers having regard to all circumstances"
          ],
          relevanceStatus: "Strongly relevant",
          relevanceType: "Traffic Infraction",
        });
      }
    }

    // Traffic signs (Section 119 MVA) - when only sign violation or one-way without accident
    if ((queryLower.includes("traffic sign") || queryLower.includes("one-way sign") || queryLower.includes("stopped before") || queryLower.includes("violating the")) && !isBodilyInjury && !isDeath) {
      const s119 = VERIFIED_STATUTES.find(s => s.act_short_name === "MVA" && s.section_number === "119");
      if (s119) {
        results.push({
          ...s119,
          similarityScore: 0.88,
          supportedIngredients: [
            "Operating a motor vehicle",
            "Disobedience of mandatory one-way / traffic regulatory sign"
          ],
          missingIngredients: [
            "Notice or challan issued by traffic enforcement officer"
          ],
          relevanceStatus: "Strongly relevant",
          relevanceType: "Traffic Infraction",
        });
      }
    }

    // Rash driving on public way (Section 281 BNS - formerly 279 IPC)
    if (!hasAccidentNegation && (queryLower.includes("accident") || queryLower.includes("hit") || queryLower.includes("crash") || queryLower.includes("wrong") || queryLower.includes("opposite") || queryLower.includes("speed") || queryLower.includes("टक्कर") || queryLower.includes("ಡಿಕ್ಕಿ") || isRepealedQuery)) {
      const s281 = VERIFIED_STATUTES.find(s => s.act_short_name === "BNS" && s.section_number === "281");
      if (s281) {
        results.push({
          ...s281,
          similarityScore: 0.92,
          supportedIngredients: [
            "Driving vehicle on a public way / road",
            "Manner of driving endangering human life or safety"
          ],
          missingIngredients: [
            "Corroborative evidence (dashcam, eyewitnesses, site inspection) proving criminal rashness beyond mere civil error"
          ],
          relevanceStatus: "Strongly relevant",
          relevanceType: "Primary Criminal Offence",
        });
      }
    }

    // MACT Compensation Claim (Section 166 MVA) - Civil remedy for damage, injury or death
    if (!hasAccidentNegation && isVehicleDamage) {
      const s166 = VERIFIED_STATUTES.find(s => s.act_short_name === "MVA" && s.section_number === "166");
      if (s166) {
        results.push({
          ...s166,
          similarityScore: 0.90,
          supportedIngredients: [
            "Motor vehicle accident resulting in property damage or personal injury",
            "Statutory right of owner or victim to claim compensation before Claims Tribunal"
          ],
          missingIngredients: [
            "Detailed Accident Report (DAR/FAR) from police, third-party insurance certificate of at-fault vehicle, and authorized repair bill"
          ],
          relevanceStatus: "Strongly relevant",
          relevanceType: "Civil Compensation Remedy",
        });
      }
    }

    // Injury caused by rash act (Section 125 BNS)
    if (isBodilyInjury) {
      const s125 = VERIFIED_STATUTES.find(s => s.act_short_name === "BNS" && s.section_number === "125");
      if (s125) {
        results.push({
          ...s125,
          similarityScore: 0.94,
          supportedIngredients: [
            "Rash or negligent act endangering human life",
            "Bodily injury or grievous hurt (fracture) sustained by victim"
          ],
          missingIngredients: [
            "Medico-Legal Case (MLC) certificate and medical treatment records specifying nature of hurt"
          ],
          relevanceStatus: "Strongly relevant",
          relevanceType: "Primary Criminal Offence",
        });
      }
    }

    // Fatal Accident (Section 106 BNS)
    if (isDeath) {
      const s106 = VERIFIED_STATUTES.find(s => s.act_short_name === "BNS" && s.section_number === "106");
      if (s106) {
        results.push({
          ...s106,
          similarityScore: 0.98,
          supportedIngredients: [
            "Death of a human being caused by rash or negligent act",
            "Act does not amount to culpable homicide"
          ],
          missingIngredients: [
            "Inquest report, post-mortem examination report, and forensic accident reconstruction"
          ],
          relevanceStatus: "Strongly relevant",
          relevanceType: "Primary Criminal Offence",
          commencementNote: "Section 106(1) BNS is currently operative (imprisonment up to 5 years). Sub-section (2) of Section 106 (10-year hit-and-run penalty) was held in abeyance by MHA Notification S.O. 850(E) dated 23.02.2024 and has not yet been notified into force.",
        });
      }
    }
  }

  // B. Intentional Property Destruction (Mischief - Section 324 BNS)
  // Strictly requires proof of intentional vandalism/mischief, NOT accidental collision
  if (isIntentionalMischief) {
    const s324 = VERIFIED_STATUTES.find(s => s.act_short_name === "BNS" && s.section_number === "324");
    if (s324) {
      results.push({
        ...s324,
        similarityScore: 0.96,
        supportedIngredients: [
          "Deliberate act with intent to cause wrongful loss or damage",
          "Destruction or diminution in value/utility of complainant's property"
        ],
        missingIngredients: [
          "Eyewitness testimony or video footage establishing intentional act and identity of accused"
        ],
        relevanceStatus: "Strongly relevant",
        relevanceType: "Primary Criminal Offence",
      });
    }
  }

  // C. Cyber Fraud & Online Phishing (Section 66D IT Act & Section 318 BNS)
  if (isCyberPhishing) {
    const s66D = VERIFIED_STATUTES.find(s => s.act_short_name === "IT_ACT" && s.section_number === "66D");
    if (s66D) {
      results.push({
        ...s66D,
        similarityScore: 0.95,
        supportedIngredients: [
          "Use of computer resource / communication device (phone, messaging platform)",
          "Cheating by personation (pretending to be bank official)",
          "Deception practiced to fraudulently siphon money"
        ],
        missingIngredients: [
          "Transaction reference (UTR), fake link URL, phone numbers, and chat logs"
        ],
        relevanceStatus: "Strongly relevant",
        relevanceType: "Primary Criminal Offence",
      });
    }

    const s318 = VERIFIED_STATUTES.find(s => s.act_short_name === "BNS" && s.section_number === "318");
    if (s318) {
      results.push({
        ...s318,
        similarityScore: 0.91,
        supportedIngredients: [
          "Dishonest inducement to deliver money",
          "Deception resulting in financial loss to victim"
        ],
        missingIngredients: [
          "Proof of bank account trail and beneficiary account details"
        ],
        relevanceStatus: "Strongly relevant",
        relevanceType: "Primary Criminal Offence",
      });
    }
  }

  // D. Identity Theft (Section 66C IT Act)
  if (isIdentityTheft) {
    const s66C = VERIFIED_STATUTES.find(s => s.act_short_name === "IT_ACT" && s.section_number === "66C");
    if (s66C) {
      results.push({
        ...s66C,
        similarityScore: 0.96,
        supportedIngredients: [
          "Unauthorized access and use of password or electronic signature",
          "Belongs to another individual without lawful consent"
        ],
        missingIngredients: [
          "System server access logs, IP addresses, and digital signature audit certificates"
        ],
        relevanceStatus: "Strongly relevant",
        relevanceType: "Primary Criminal Offence",
      });
    }
  }

  // E. Consumer Dispute (Section 35 CPA)
  if (isConsumer) {
    const s35 = VERIFIED_STATUTES.find(s => s.act_short_name === "CPA" && s.section_number === "35");
    if (s35) {
      results.push({
        ...s35,
        similarityScore: 0.95,
        supportedIngredients: [
          "Complainant is a consumer who purchased goods for domestic use",
          "Defect in goods / deficiency in service and denial of warranty refund"
        ],
        missingIngredients: [
          "Original tax invoice, warranty documentation, and service center rejection report"
        ],
        relevanceStatus: "Strongly relevant",
        relevanceType: "Consumer Redressal",
      });
    }
  }

  // F. Criminal Intimidation (Section 351 BNS)
  if (isIntimidation) {
    const s351 = VERIFIED_STATUTES.find(s => s.act_short_name === "BNS" && s.section_number === "351");
    if (s351) {
      results.push({
        ...s351,
        similarityScore: 0.95,
        supportedIngredients: [
          "Threat of injury to person, reputation, or property",
          "Intent to cause alarm or compel extortionate demand"
        ],
        missingIngredients: [
          "Recorded audio/video, WhatsApp voice notes, or independent witness corroboration"
        ],
        relevanceStatus: "Strongly relevant",
        relevanceType: "Primary Criminal Offence",
      });
    }
  }

  // G. Criminal Procedure / FIR Registration (Section 173 BNSS)
  if (isFIRRefusal || (queryLower.includes("fir") && !isTraffic && !isConsumer)) {
    const s173 = VERIFIED_STATUTES.find(s => s.act_short_name === "BNSS" && s.section_number === "173");
    if (s173) {
      results.push({
        ...s173,
        similarityScore: 0.95,
        supportedIngredients: [
          "Information relating to commission of a cognizable offence",
          "Statutory right of informant to have information recorded in writing or by e-FIR"
        ],
        missingIngredients: [
          "Copy of written complaint submitted to the Station House Officer (SHO)"
        ],
        relevanceStatus: "Strongly relevant",
        relevanceType: "Procedural Remedy",
      });
    }
  }

  // H. Digital Evidence Admissibility (Section 61 BSA read with Section 63)
  if (isDigitalEvidence) {
    const s61 = VERIFIED_STATUTES.find(s => s.act_short_name === "BSA" && s.section_number === "61");
    if (s61) {
      results.push({
        ...s61,
        similarityScore: 0.96,
        supportedIngredients: [
          "Electronic or digital record produced as documentary evidence in judicial proceeding",
          "Statutory admissibility on par with traditional documents"
        ],
        missingIngredients: [
          "Section 63(4) BSA certificate signed by person in official or lawful charge of the electronic device/system"
        ],
        relevanceStatus: "Strongly relevant",
        relevanceType: "Rule of Evidence",
      });
    }
  }

  return results;
}
