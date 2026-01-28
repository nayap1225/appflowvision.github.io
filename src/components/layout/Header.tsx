const HeaderDefault = (props: Record<string, string | null>) => {
  const { title } = props;
  console.log(props);
  return (
    <header className="flex justify-between items-center">
      <h1>{title}</h1>
    </header>
  );
};

export default HeaderDefault;
