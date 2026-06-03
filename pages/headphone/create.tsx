import CreateHeadphoneForm from "@components/CreateHeadphoneForm";
import { useGlobalContext } from "@context/global/globalContextProvider";
import HttpProvider from "@lib/httpProvider";
import { CreateHeadphoneDTO } from "@models/headphone/createHeadphone";
import router, { NextRouter } from "next/router";
import React from "react";

const onCreateHeadphone = async (
  createHeadphone: CreateHeadphoneDTO,
  router: NextRouter,
) => {
  const httpProvider = new HttpProvider();
  const id = await httpProvider.post<CreateHeadphoneDTO, string>(
    `/api/headphone/create`,
    createHeadphone,
  );
  await router.push(`/headphone/${id}`);
};

const CreateHeadphone = () => {
  const { updatePageTile } = useGlobalContext();
  React.useEffect(() => {
    updatePageTile("Create a Headphone Listing");
  }, [updatePageTile]);
  return (
    <>
      <React.Fragment>
        <CreateHeadphoneForm
          onCreateHeadphone={(model: CreateHeadphoneDTO) =>
            onCreateHeadphone(model, router)
          }
        />
      </React.Fragment>
    </>
  );
};

export default CreateHeadphone;
