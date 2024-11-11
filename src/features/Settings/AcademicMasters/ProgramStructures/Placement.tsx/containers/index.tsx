import EditableRow from "@/features/Settings/AcademicMasters/ProgramStructures/Placement.tsx/containers/EditableRow";

import translator from "@/i18n/translator";

import {
  AYWisePlacement,
  IPlacementData,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import { VIEW } from "@/features/Settings/constants";

export const ayInitialValues = {
  term_name: "",
  term_ay: 0,
};

export const newColumns = (
  initialStartTermNumber: number,
  aePattern: number,
  selctedAction: string | null,
  onTermDataChange: (newTermData: AYWisePlacement[]) => void,
) => {
  let startTermNumber = initialStartTermNumber;
  let lastUsedTerm = 0;
  let count = 1.5;
  let prevCount: number = 0;
  const termData: { uid: string; term_name: string; term_ay: number }[] = [];

  const columns = [
    {
      title: translator("settings.academicMasters.programStructure.classColumns.class"),
      dataIndex: "class_name",
      key: "class_name",
    },
    {
      title: translator("settings.academicMasters.programStructure.classColumns.classDuration"),
      dataIndex: "class_duration",
      key: "class_duration",
    },
    {
      title: translator("settings.academicMasters.programStructure.classColumns.noOfAcademicTerms"),
      dataIndex: "no_of_academic_terms",
      key: "no_of_academic_terms",
    },
    {
      title: translator("settings.academicMasters.programStructure.classColumns.ayWisePlacementOfAcademicTerms"),
      dataIndex: "terms",
      key: "terms",
      render: (_: string, placementData: IPlacementData) => {
        const terms: string[] = [];
        let options: string[] = [];
        const count1 = placementData.class_duration as number;

        if (selctedAction !== VIEW) {
          switch (true) {
            case placementData.class_duration === 1 && placementData.no_of_academic_terms === 1:
              terms.push(`AY-${startTermNumber}`);
              lastUsedTerm = startTermNumber + 1;
              startTermNumber += 1;
              break;

            case placementData.class_duration === 1.5 && placementData.no_of_academic_terms === 1:
              terms.push(`AY-${startTermNumber}`);
              lastUsedTerm = startTermNumber + 1;
              startTermNumber += 1;
              break;

            // Case 1: Class duration is 1 year with 2 academic terms
            case placementData.class_duration === 1 && placementData.no_of_academic_terms === 2:
              // Add the first academic term as AY-{startTermNumber}
              terms.push(`AY-${startTermNumber}`);
              // terms.push(`AY-${startTermNumber}`);
              // Add the second academic term; increment only if lastUsedTerm equals startTermNumber
              terms.push(`AY-${prevCount % 1 === 0 ? startTermNumber : startTermNumber + 1}`);
              // Update lastUsedTerm to the current term
              lastUsedTerm = startTermNumber + 1;
              // Increment startTermNumber for the next class year
              startTermNumber += 1;
              break;

            // Case 2: Class duration is 1.5 years with 2 academic terms
            case placementData.class_duration === 1.5 && placementData.no_of_academic_terms === 2:
              // Add the first academic term as AY-{startTermNumber}
              terms.push(`AY-${startTermNumber}`);
              // Add the second academic term as AY-{startTermNumber + 1}
              terms.push(`AY-${startTermNumber + 1}`);
              // Update lastUsedTerm to the next term
              lastUsedTerm = startTermNumber + 1;
              // Increment startTermNumber for the next class year
              startTermNumber += 1;
              break;

            // Case 3: Class duration is 1.5 years with 3 academic terms
            case placementData.class_duration === 1.5 && placementData.no_of_academic_terms === 3:
              // Add the first academic term as AY-{startTermNumber}
              terms.push(`AY-${startTermNumber}`);
              // Define options for the middle term, either AY-{startTermNumber} or AY-{startTermNumber + 1}
              options = [`AY-${startTermNumber}`, `AY-${startTermNumber + 1}`];
              // Set the middle term default as the first option in the list
              terms.push(options[0]);
              // Add the third academic term as AY-{startTermNumber + 1}
              terms.push(`AY-${startTermNumber + 1}`);
              // Update lastUsedTerm to the next term
              lastUsedTerm = startTermNumber + 1;
              // Increment startTermNumber for the next class year
              startTermNumber += 1;
              break;

            // Case 4: Class duration is 1 year with 3 academic terms
            case placementData.class_duration === 1 && placementData.no_of_academic_terms === 3:
              // Add the first academic term as AY-{startTermNumber}
              terms.push(`AY-${startTermNumber}`);
              // Define options for the middle term, either AY-{startTermNumber} or AY-{startTermNumber + 1}
              options = [`AY-${startTermNumber}`, `AY-${startTermNumber + 1}`];
              // Set the middle term default as the first option in the list
              terms.push(options[0]);
              // Add the third academic term as AY-{startTermNumber + 1}
              terms.push(`AY-${prevCount % 1 !== 0 ? startTermNumber + 1 : startTermNumber}`);
              // Update lastUsedTerm to the next term
              lastUsedTerm = startTermNumber + 1;
              // Increment startTermNumber by 2 to account for the third term in the next class year
              startTermNumber += 2;
              break;
          }
        }

        prevCount += count1;
        startTermNumber = lastUsedTerm;
        if (prevCount == 3) {
          if (count % 1 === 0) {
            startTermNumber += 1;
          }
        }
        count += placementData.class_duration as number;

        // Populate termData based on selected action
        if (selctedAction === VIEW) {
          // If viewing, populate termData with existing placement data
          console.log(placementData.ay_wise_placement);
          termData.length = 0; // Clear previous data
          placementData.ay_wise_placement?.forEach((t) => {
            terms.push(`AY-${t.term_ay}`);
          });
        } else if (termData.length <= aePattern * 2) {
          // Populate termData with generated terms for other actions
          terms.forEach((term, index) => {
            const existingTerm = placementData.ay_wise_placement?.find(
              (t) => t.term_name === `Term-${index + 1}` || t.term_name === `Term ${index + 1}`,
            );
            const uid = existingTerm?.uid ? existingTerm.uid : termData.length.toString();

            termData.push({
              uid: uid,
              term_name: `Term-${index + 1}`,
              term_ay: parseInt(term.split("-")[1]), // Extract AY number
            });
          });
        }

        const handleTermChange = (value: string, id: number) => {
          const newTermData = [...termData];
          newTermData[id].term_ay = parseInt(value.split("-")[1]);
          onTermDataChange(newTermData);
        };

        return (
          <EditableRow
            placementData={placementData}
            terms={terms}
            options={options}
            handleTermChange={handleTermChange}
            selctedAction={selctedAction}
            termData={termData}
            index={0}
          />
        );
      },
    },
  ];

  return { columns, termData };
};
